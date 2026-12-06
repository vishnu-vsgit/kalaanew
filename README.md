# Kalaa.png — Official Website

**Design with Intent.**  
An Independent Graphic Design & Skill Development Studio (`https://kalaa.systems`).

---

## Project Overview

This repository contains the complete, production-structured web application for **Kalaa.png** (Sole Proprietorship, Founder & Proprietor: **Vishnu VS**), built as a single-page editorial portfolio and direct email enquiry platform.

### Key Features
- **Monochromatic Editorial Design**: Stark `#000000` / `#FFFFFF` palette with `Familjen Grotesk`, `Plus Jakarta Sans`, and `Martian Mono` via `next/font/google`.
- **14 Approved Motion Interactions**: Lenis smooth scrolling, GSAP ScrollTrigger choreography, masked typography reveals, staggered entrances, magnetic CTAs, desktop custom cursor, image curtain reveals, subtle parallax, marquee strip, lightweight logo preloader, interactive service accordion, accessible full-screen navigation overlay, portfolio hover effects, and footer reveal animation — all respecting `prefers-reduced-motion`.
- **Dual Enquiry Forms → Direct Email**: Validated **Design Project Enquiry** and **Training Session Enquiry** forms delivered directly to `vishnu@kalaa.systems` via server-side SMTP (`Reply-To` set to the visitor's email), with rate limiting, honeypot protection, and duplicate-submission checks.

---

## Technology Stack

- **Framework**: Next.js 15 (App Router), React 19, TypeScript 5
- **Styling**: Tailwind CSS v4 + custom CSS (`src/app/globals.css`)
- **Motion**: GSAP + ScrollTrigger, Lenis
- **Email Delivery**: Nodemailer (server-side authenticated SMTP)
- **Validation & Testing**: Zod, Vitest

---

## Local Development Setup

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment Variables
Copy `.env.example` to `.env.local` (never commit `.env.local`) and fill in your **Polpo Mail** Personal Access Token (`SMTP_PASSWORD`) with `send` permission:
```bash
cp .env.example .env.local
```

### 3. Start Development Server
```bash
npm run dev
```
Open `http://localhost:3000`.

---

## Available Commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start Next.js development server with Turbopack |
| `npm run build` | Build production bundle |
| `npm run start` | Run production server locally |
| `npm run typecheck` | Run strict TypeScript compiler checks |
| `npm run lint` | Run ESLint across the repository |
| `npm run test` | Execute Vitest automated test suite |
