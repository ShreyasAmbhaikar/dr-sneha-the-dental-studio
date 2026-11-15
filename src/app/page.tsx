import type { Metadata } from "next";
import CtaBand from "@/components/cta-band";
import Doctor from "@/components/doctor";
import Faq from "@/components/faq";
import Footer from "@/components/footer";
import Header from "@/components/header";
import Hero from "@/components/hero";
import JsonLd from "@/components/json-ld";
import Reviews from "@/components/reviews";
import Technology from "@/components/technology";
import Transformations from "@/components/transformations";
import Treatments from "@/components/treatments";
import { homeGraph } from "@/lib/schema";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  // Absolute title so the template isn't appended to the home page title.
  title: { absolute: `Dentist in Wadgaon Sheri, Pune | ${site.name}` },
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: site.name,
    locale: site.locale,
    title: `Dentist in Wadgaon Sheri, Pune | ${site.name}`,
    description: site.description,
  },
};

export default function Home() {
  return (
    <>
      <link
        rel="preload"
        as="image"
        href="/images/hero-patient-mobile.webp"
        media="(max-width: 1023px)"
        fetchPriority="high"
      />
      <link
        rel="preload"
        as="image"
        href="/images/hero-patient-hd.webp"
        media="(min-width: 1024px)"
        fetchPriority="high"
      />
      <JsonLd data={homeGraph()} />
      <Header />
      <main id="main">
        <Hero />
        <Treatments />
        <Doctor />
        <Technology />
        <Transformations />
        <Reviews />
        <Faq />
        <CtaBand />
      </main>
      <Footer />
    </>
  );
}
