import nodemailer from "nodemailer";
import type { EnquiryType } from "@/types/cms";

export interface SmtpConfig {
  host: string;
  port: number;
  secure: boolean;
  user: string;
  password: string;
  from: string;
  to: string;
}

export function getSmtpConfig(): SmtpConfig | null {
  const host = process.env.SMTP_HOST?.trim();
  const portRaw = process.env.SMTP_PORT?.trim();
  const user = process.env.SMTP_USER?.trim();
  const password = process.env.SMTP_PASSWORD;
  const from = process.env.MAIL_FROM?.trim();
  const to = process.env.ENQUIRY_TO?.trim() || "vishnu@kalaa.systems";

  if (!host || !portRaw || !user || !password || !from) {
    return null;
  }

  const port = Number(portRaw);
  if (!Number.isFinite(port) || port <= 0) {
    return null;
  }

  const secure =
    process.env.SMTP_SECURE !== undefined
      ? process.env.SMTP_SECURE === "true"
      : port === 465;

  return {
    host,
    port,
    secure,
    user,
    password,
    from,
    to,
  };
}

function escapeHtml(input: string): string {
  return input
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export interface SendEnquiryEmailInput {
  enquiryId: string;
  enquiryType: EnquiryType;
  fullName: string;
  email: string;
  phone: string;
  selectedItem: string;
  description: string;
  referralSource: string | null;
  createdAt: string;
}

export interface SendEnquiryEmailResult {
  delivered: boolean;
  recipient: string;
  messageId?: string;
  errorMessage?: string;
}

export async function sendEnquiryNotificationEmail(
  payload: SendEnquiryEmailInput
): Promise<SendEnquiryEmailResult> {
  const config = getSmtpConfig();
  const recipient = config?.to || process.env.ENQUIRY_TO || "vishnu@kalaa.systems";

  if (!config) {
    return {
      delivered: false,
      recipient,
      errorMessage:
        "SMTP credentials are not configured on the server (SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASSWORD, MAIL_FROM).",
    };
  }

  const transporter = nodemailer.createTransport({
    host: config.host,
    port: config.port,
    secure: config.secure,
    connectionTimeout: 10000,
    greetingTimeout: 10000,
    socketTimeout: 15000,
    auth: {
      user: config.user,
      pass: config.password,
    },
    tls: {
      minVersion: "TLSv1.2",
    },
  });

  const typeLabel =
    payload.enquiryType === "workshop"
      ? "Training Session Enquiry"
      : "Design Project Enquiry";

  const subject = `[Kalaa.png] ${typeLabel} — ${payload.selectedItem} (${payload.fullName})`;

  const textBody = [
    `Kalaa.png — ${typeLabel}`,
    `Enquiry ID: ${payload.enquiryId}`,
    `Submitted At: ${payload.createdAt}`,
    "",
    `Full Name: ${payload.fullName}`,
    `Email: ${payload.email}`,
    `Phone: ${payload.phone}`,
    `${payload.enquiryType === "workshop" ? "Programme" : "Required Service"}: ${payload.selectedItem}`,
    `How did you hear about us?: ${payload.referralSource || "Not specified"}`,
    "",
    "Description:",
    payload.description,
  ].join("\n");

  const htmlBody = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; background:#000000; color:#ffffff; padding:32px; max-width:640px; margin:0 auto;">
      <p style="font-size:11px; letter-spacing:0.16em; text-transform:uppercase; color:#a3a3a3; margin:0 0 8px;">Kalaa.png — ${escapeHtml(typeLabel)}</p>
      <h1 style="font-size:22px; font-weight:600; margin:0 0 24px; color:#ffffff;">${escapeHtml(payload.selectedItem)}</h1>
      <table style="width:100%; border-collapse:collapse; font-size:14px;">
        <tr><td style="padding:8px 0; color:#a3a3a3; width:160px;">Full Name</td><td style="padding:8px 0; color:#ffffff;">${escapeHtml(payload.fullName)}</td></tr>
        <tr><td style="padding:8px 0; color:#a3a3a3;">Email</td><td style="padding:8px 0; color:#ffffff;">${escapeHtml(payload.email)}</td></tr>
        <tr><td style="padding:8px 0; color:#a3a3a3;">Phone</td><td style="padding:8px 0; color:#ffffff;">${escapeHtml(payload.phone)}</td></tr>
        <tr><td style="padding:8px 0; color:#a3a3a3;">Selection</td><td style="padding:8px 0; color:#ffffff;">${escapeHtml(payload.selectedItem)}</td></tr>
        <tr><td style="padding:8px 0; color:#a3a3a3;">Referral</td><td style="padding:8px 0; color:#ffffff;">${escapeHtml(payload.referralSource || "Not specified")}</td></tr>
        <tr><td style="padding:8px 0; color:#a3a3a3;">Enquiry ID</td><td style="padding:8px 0; color:#d4d4d4; font-family:monospace;">${escapeHtml(payload.enquiryId)}</td></tr>
      </table>
      <div style="margin-top:24px; padding-top:16px; border-top:1px solid #262626;">
        <p style="font-size:11px; letter-spacing:0.12em; text-transform:uppercase; color:#a3a3a3; margin:0 0 8px;">Enquiry Details</p>
        <p style="font-size:14px; line-height:1.6; color:#ffffff; white-space:pre-wrap; margin:0;">${escapeHtml(payload.description)}</p>
      </div>
    </div>
  `;

  try {
    const info = await transporter.sendMail({
      from: config.from,
      to: config.to,
      replyTo: `${payload.fullName.replace(/[\r\n]/g, "")} <${payload.email}>`,
      subject,
      text: textBody,
      html: htmlBody,
    });

    return {
      delivered: true,
      recipient: config.to,
      messageId: info.messageId,
    };
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Unknown SMTP delivery error";
    return {
      delivered: false,
      recipient: config.to,
      errorMessage: message,
    };
  }
}
