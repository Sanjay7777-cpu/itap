import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/itap/Navbar";
import { Hero } from "@/components/itap/Hero";
import { TrustedBy } from "@/components/itap/TrustedBy";
import { WhatIsItap } from "@/components/itap/WhatIsItap";
import { WhyChoose } from "@/components/itap/WhyChoose";
import { HowItWorks } from "@/components/itap/HowItWorks";
import { Products } from "@/components/itap/Products";
import { ItapFamily } from "@/components/itap/ItapFamily";
import { WhoIsItFor } from "@/components/itap/WhoIsItFor";
import { PortfolioDemo } from "@/components/itap/PortfolioDemo";
import { CorporateSolutions } from "@/components/itap/CorporateSolutions";
import { Comparison } from "@/components/itap/Comparison";
import { Testimonials } from "@/components/itap/Testimonials";
import { FAQ } from "@/components/itap/FAQ";
import { Contact } from "@/components/itap/Contact";
import { Footer } from "@/components/itap/Footer";

export const Route = createFileRoute("/")({
  head: () => ({
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "iTap",
          alternateName: "iTap by DreamDTS",
          url: "https://itap.dreamdts.com",
          description:
            "Premium NFC smart business cards and bands. Share your portfolio, contacts and socials with one tap — no app required.",
          brand: "iTap",
          parentOrganization: {
            "@type": "Organization",
            name: "Dream Digital Technology Solutions",
            url: "https://dreamdts.com",
          },
          address: {
            "@type": "PostalAddress",
            addressLocality: "Dubai",
            addressCountry: "AE",
          },
          sameAs: [],
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Product",
          name: "iTap Smart NFC Business Card",
          description:
            "Premium NFC-enabled smart business card. Instantly share your portfolio, contacts, socials and brochure with one tap. Works on iOS and Android — no app required.",
          brand: { "@type": "Brand", name: "iTap" },
          category: "NFC Business Card",
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: "4.9",
            reviewCount: "1280",
          },
        }),
      },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      <TrustedBy />
      <WhatIsItap />
      <WhyChoose />
      <HowItWorks />
      <Products />
      <ItapFamily />
      <WhoIsItFor />
      <PortfolioDemo />
      <CorporateSolutions />
      <Comparison />
      <Testimonials />
      <FAQ />
      <Contact />
      <Footer />
    </main>
  );
}
