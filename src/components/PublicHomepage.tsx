"use client";

import { useRef, useState } from "react";
import { CustomCursor } from "@/components/animations/CustomCursor";
import {
  MarqueeStrip,
  ScrollAnimations,
} from "@/components/animations/MotionPrimitives";
import { Preloader } from "@/components/animations/Preloader";
import { SmoothScrollProvider } from "@/components/animations/SmoothScrollProvider";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { AboutSection } from "@/components/sections/AboutSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { FooterSection } from "@/components/sections/FooterSection";
import { FounderSection } from "@/components/sections/FounderSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { WorkSection } from "@/components/sections/WorkSection";
import { WorkshopsSection } from "@/components/sections/WorkshopsSection";
import type { EnquiryType, PublicSitePayload } from "@/types/cms";

export function PublicHomepage({ data }: { data: PublicSitePayload }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeEnquiryTab, setActiveEnquiryTab] =
    useState<EnquiryType>("project");
  const [preselectedService, setPreselectedService] = useState<string>(
    data.services[0]?.title ?? ""
  );
  const [preselectedProgramme, setPreselectedProgramme] = useState<string>(
    data.programmes[0]?.title ?? ""
  );

  const scrollToContact = () => {
    const target = document.getElementById("contact");
    if (!target) return;
    if (window.__kalaaLenis) {
      window.__kalaaLenis.scrollTo(target, { offset: -24 });
    } else {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleEnquireService = (serviceTitle: string) => {
    setActiveEnquiryTab("project");
    setPreselectedService(serviceTitle);
    scrollToContact();
  };

  const handleEnquireWorkshop = (programmeTitle?: string) => {
    setActiveEnquiryTab("workshop");
    if (programmeTitle) setPreselectedProgramme(programmeTitle);
    scrollToContact();
  };

  const marqueeItems = [
    data.settings.tagline.toUpperCase(),
    "BRAND IDENTITY",
    "LOGO DESIGN",
    "POSTER & FLYER",
    "UI/UX DESIGN",
    "OFFLINE TRAINING SESSIONS",
  ];

  const hasProjects = data.projects.length > 0;

  return (
    <SmoothScrollProvider>
      <Preloader
        brandName={data.settings.brand_name}
        logoUrl={data.settings.official_logo_url}
        logoAlt={data.settings.official_logo_alt}
      />
      <CustomCursor />

      <div ref={containerRef} className="min-h-screen bg-black text-white">
        <ScrollAnimations containerRef={containerRef} />

        <SiteHeader
          settings={data.settings}
          hasProjects={hasProjects}
        />

        <main id="main-content">
          <div className="flex min-h-[calc(100svh-102px)] flex-col justify-between md:min-h-[calc(100svh-82px)]">
            <HeroSection hero={data.content.hero} settings={data.settings} />
            <MarqueeStrip items={marqueeItems} />
          </div>

          <WorkSection copy={data.content.work} projects={data.projects} />

          <ServicesSection
            copy={data.content.services}
            services={data.services}
            onEnquireService={handleEnquireService}
          />

          <WorkshopsSection
            copy={data.content.workshops}
            programmes={data.programmes}
            workshops={data.workshops}
            workshopMedia={data.workshopMedia}
            onEnquireWorkshop={handleEnquireWorkshop}
          />

          <AboutSection copy={data.content.about} settings={data.settings} />

          <FounderSection
            copy={data.content.founder}
            founder={data.founder}
            teamMembers={data.teamMembers}
            testimonials={data.testimonials}
          />

          <ContactSection
            copy={data.content.contact}
            settings={data.settings}
            services={data.services}
            programmes={data.programmes}
            activeTab={activeEnquiryTab}
            onTabChange={setActiveEnquiryTab}
            preselectedService={preselectedService}
            preselectedProgramme={preselectedProgramme}
          />
        </main>

        <FooterSection settings={data.settings} />
      </div>
    </SmoothScrollProvider>
  );
}
