import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarCheck, Phone } from "lucide-react";
import { site } from "@/lib/site";
import type { Treatment } from "@/lib/treatments";
import { Breadcrumbs, Container } from "./ui";

export default function TreatmentHero({ t }: { t: Treatment }) {
  const headingTitle = t.slug === "general-dentistry" ? "General Dentistry" : t.name;

  return (
    <section className="relative overflow-hidden">
      {/* Cinematic Treatment Hero Banner - Straight bottom, compact sleek height matching General Dentistry */}
      <div className="relative flex items-center overflow-hidden text-white">
        {/* Background Image: Clinical Treatment Banner Photo */}
        <div className="absolute inset-0 -z-20">
          <picture className="absolute inset-0 block h-full w-full">
            <source
              media="(max-width: 767px)"
              srcSet="/images/treatments/general-hero-banner-mobile.webp"
              type="image/webp"
            />
            <source
              media="(min-width: 768px)"
              srcSet="/images/treatments/general-hero-banner.webp"
              type="image/webp"
            />
            <img
              src="/images/treatments/general-hero-banner.webp"
              alt={`${headingTitle} at Dr. Sneha-The Dental Studio Wadgaon Sheri Pune`}
              fetchPriority="high"
              decoding="async"
              className="h-full w-full object-cover object-right sm:object-center lg:object-[82%_center]"
            />
          </picture>
        </div>

        {/* Cinematic Overlay: Fresh, luminous Dental Studio brand teal gradient */}
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10"
          style={{
            background:
              "linear-gradient(90deg, rgba(7, 56, 64, 0.85) 0%, rgba(8, 79, 89, 0.74) 35%, rgba(8, 104, 116, 0.46) 65%, rgba(8, 104, 116, 0.16) 85%, rgba(8, 104, 116, 0.03) 100%)",
          }}
        />

        {/* Theme accent highlights */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -left-12 -top-12 -z-10 h-[320px] w-[320px] rounded-full bg-lime/20 blur-[90px]"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-[28%] -z-10 h-[280px] w-[280px] rounded-full bg-[#14b8a6]/20 blur-[90px]"
        />

        <Container className="relative z-10 w-full py-7 sm:py-8.5 lg:py-10">
          <div className="max-w-[760px]">
            {/* Breadcrumbs */}
            <Breadcrumbs
              light
              items={[
                { name: "Home", href: "/" },
                { name: "Treatments", href: "/treatments" },
                { name: t.name },
              ]}
            />

            {/* Main Heading & Target Location */}
            <h1 className="mt-3.5 max-w-[760px] pt-1 pb-1 font-display text-[32px] font-extrabold leading-[1.16] tracking-tight text-white sm:text-[42px] lg:text-[48px] xl:text-[52px]">
              {headingTitle}{" "}
              <span className="block mt-1 sm:mt-1.5 pb-1 bg-gradient-to-r from-[#e4ff6b] via-[#c4ee2a] to-[#a9e00b] bg-clip-text text-transparent">
                in Wadgaon Sheri, Pune
              </span>
            </h1>

            {/* Call to Action Buttons */}
            <div className="mt-5 sm:mt-6 flex flex-wrap items-center gap-3.5">
              <Link
                href="#contact"
                className="btn-lime h-[46px] sm:h-[48px] px-7 text-[15px] sm:text-[15.5px] font-bold shadow-md transition hover:-translate-y-0.5"
              >
                <CalendarCheck className="h-4.5 w-4.5" strokeWidth={2} />
                <span>Book a Consultation</span>
                <ArrowRight className="h-4 w-4" strokeWidth={2.2} />
              </Link>

              <a
                href={`tel:${site.phoneHref}`}
                className="inline-flex h-[46px] sm:h-[48px] items-center gap-2 rounded-full border border-white/25 bg-white/12 px-6 font-display text-[14.5px] sm:text-[15px] font-bold text-white backdrop-blur-md transition hover:-translate-y-0.5 hover:bg-white/20"
              >
                <Phone className="h-4 w-4 text-lime" strokeWidth={2.2} />
                <span>Call Clinic: {site.phone}</span>
              </a>
            </div>
          </div>
        </Container>
      </div>
    </section>
  );
}
