"use client";

import AnnouncementBar from "@/components/sections/announcement-bar";
import Header from "@/components/sections/header";
import Hero from "@/components/sections/hero";
import WinterEssentialsCarousel from "@/components/sections/winter-essentials-carousel";
import EverydayWinterBanner from "@/components/sections/everyday-winter-banner";
import BrandPhilosophy from "@/components/sections/brand-philosophy";
import TrustBadges from "@/components/sections/trust-badges";
import BrandFooterBanner from "@/components/sections/brand-footer-banner";
import Footer from "@/components/sections/footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <AnnouncementBar />
      <Header />
      <Hero />
      <WinterEssentialsCarousel />
      <EverydayWinterBanner />
      <BrandPhilosophy />
      <TrustBadges />
      <BrandFooterBanner />
      <Footer />
    </main>
  );
}
