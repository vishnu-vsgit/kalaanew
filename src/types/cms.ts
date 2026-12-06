export type ContentStatus = "draft" | "published" | "archived";
export type StorageBucket = "public-media" | "private-drafts";
export type PortfolioCategory = "Posters and Flyers" | "College Workshops";
export type EnquiryType = "project" | "workshop";
export type EmailDeliveryStatus = "pending" | "sent" | "failed";

export interface SiteSettings {
  id: string;
  status: "draft" | "published";
  brand_name: string;
  legal_name: string;
  business_structure: string;
  establishment_date: string;
  tagline: string;
  business_description: string;
  domain: string;
  language: string;
  email: string;
  phone: string;
  whatsapp: string;
  address: string;
  instagram_url: string;
  gst_registered: boolean;
  gstin: string;
  udyam_registered: boolean;
  udyam_number: string;
  official_logo_bucket: StorageBucket | null;
  official_logo_path: string | null;
  official_logo_alt: string | null;
  official_logo_width: number | null;
  official_logo_height: number | null;
  official_logo_url?: string | null;
  show_team_section: boolean;
  show_testimonials_section: boolean;
  published_at: string | null;
  updated_at?: string;
}

export interface HeroContent {
  headline_lines: string[];
  supporting_copy: string;
  primary_cta: string;
}

export interface SectionCopy {
  eyebrow: string;
  heading: string;
  description?: string;
  body?: string;
  cta_label?: string;
}

export interface WebsiteContentMap {
  hero: HeroContent;
  work: SectionCopy;
  services: SectionCopy;
  workshops: SectionCopy;
  about: SectionCopy;
  founder: SectionCopy;
  contact: SectionCopy;
}

export interface DesignService {
  id: string;
  service_key: string;
  replaces_id: string | null;
  service_number: string;
  title: string;
  summary: string;
  details: string | null;
  display_order: number;
  is_enabled: boolean;
  status: ContentStatus;
  published_at: string | null;
}

export interface TrainingProgramme {
  id: string;
  programme_key: string;
  replaces_id: string | null;
  title: string;
  delivery_mode: string;
  description: string;
  display_order: number;
  is_visible: boolean;
  status: ContentStatus;
  published_at: string | null;
}

export interface PortfolioMedia {
  id: string;
  project_id: string;
  storage_bucket: StorageBucket;
  storage_path: string;
  alt_text: string;
  mime_type: string;
  byte_size: number;
  width: number | null;
  height: number | null;
  display_order: number;
  is_cover: boolean;
  status: ContentStatus;
  resolved_url?: string | null;
}

export interface PortfolioProject {
  id: string;
  replaces_id: string | null;
  title: string;
  category: PortfolioCategory;
  client_or_organisation: string | null;
  description: string | null;
  completion_date: string | null;
  external_link: string | null;
  display_order: number;
  permission_to_publish: boolean;
  status: ContentStatus;
  published_at: string | null;
  media?: PortfolioMedia[];
}

export interface WorkshopEntry {
  id: string;
  replaces_id: string | null;
  title: string;
  programme_key: string | null;
  institution_name: string | null;
  workshop_date: string | null;
  description: string | null;
  display_order: number;
  permission_to_publish: boolean;
  status: ContentStatus;
  published_at: string | null;
}

export interface WorkshopMedia {
  id: string;
  workshop_id: string | null;
  storage_bucket: StorageBucket;
  storage_path: string;
  alt_text: string;
  caption: string | null;
  mime_type: string;
  byte_size: number;
  width: number | null;
  height: number | null;
  display_order: number;
  status: ContentStatus;
  resolved_url?: string | null;
}

export interface TeamMember {
  id: string;
  replaces_id: string | null;
  full_name: string;
  role_title: string;
  is_founder: boolean;
  bio: string | null;
  photo_bucket: StorageBucket | null;
  photo_path: string | null;
  photo_alt: string | null;
  resolved_photo_url?: string | null;
  display_order: number;
  is_visible: boolean;
  status: ContentStatus;
  published_at: string | null;
}

export interface Testimonial {
  id: string;
  replaces_id: string | null;
  author_name: string;
  author_role: string | null;
  organisation: string | null;
  quote: string;
  permission_to_publish: boolean;
  display_order: number;
  status: ContentStatus;
  published_at: string | null;
}

export interface EmailDeliveryRecord {
  id: string;
  enquiry_id: string;
  recipient_email: string;
  status: EmailDeliveryStatus;
  attempt_count: number;
  provider_message_id: string | null;
  error_message: string | null;
  last_attempted_at: string;
  created_at: string;
}

export interface EnquiryRecord {
  id: string;
  enquiry_type: EnquiryType;
  full_name: string;
  email: string;
  phone: string;
  selected_item: string;
  description: string;
  referral_source: string | null;
  is_reviewed: boolean;
  reviewed_at: string | null;
  created_at: string;
  email_delivery_records?: EmailDeliveryRecord[];
}

export interface PublicSitePayload {
  settings: SiteSettings;
  content: WebsiteContentMap;
  services: DesignService[];
  programmes: TrainingProgramme[];
  projects: PortfolioProject[];
  workshops: WorkshopEntry[];
  workshopMedia: WorkshopMedia[];
  founder: TeamMember | null;
  teamMembers: TeamMember[];
  testimonials: Testimonial[];
  isPreview?: boolean;
  dataSource: "supabase" | "confirmed-defaults";
}
