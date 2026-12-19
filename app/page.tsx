import type { Metadata } from "next";
import HeroSection from "@/components/sections/HeroSection";
import HomeAboutAndServices from "@/components/sections/HomeAboutAndServices";
import ProductsSection from "@/components/sections/ProductsSection";
import TestimonialTeaser from "@/components/sections/TestimonialTeaser";
import HomeContactSection from "@/components/sections/HomeContactSection";

export const metadata: Metadata = {
  title: "NAFI Solutions — Clean, Dependable Software for Modern Businesses",
  description:
    "NAFI Solutions builds custom websites, mobile apps, and business platforms — including GULBETOPS and EDUCORE — in Adama, Ethiopia.",
  openGraph: {
    title: "NAFI Solutions — Clean, Dependable Software for Modern Businesses",
    description:
      "Custom websites, mobile apps, GULBETOPS, and EDUCORE built in Adama, Ethiopia.",
  },
};

export default function HomePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "NAFI Solutions",
    url: "https://nafisolutions.com.et",
    logo: "https://nafisolutions.com.et/icon.png",
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+251959360016",
      contactType: "customer service",
      areaServed: "ET",
      availableLanguage: ["English", "Amharic"],
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: "Adama",
      addressCountry: "ET",
    },
    sameAs: [
      "https://linkedin.com/company/nafi-solutions",
      "https://instagram.com/nafisolutions",
      "https://t.me/NafiSolutions",
    ],
    description:
      "NAFI Solutions builds custom websites, mobile apps, and business platforms — including GULBETOPS and EDUCORE — in Adama, Ethiopia.",
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <HeroSection />
      <HomeAboutAndServices />
      <ProductsSection />
      <TestimonialTeaser />
      <HomeContactSection />
    </>
  );
}
