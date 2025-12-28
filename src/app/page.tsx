import AnnouncementBar from "@/components/sections/announcement-bar";
import Header from "@/components/sections/header";
import Hero from "@/components/sections/hero";
import WinterEssentialsCarousel from "@/components/sections/winter-essentials-carousel";
import EverydayWinterCallout from "@/components/sections/everyday-winter-callout";
import BrandPhilosophy from "@/components/sections/brand-philosophy";
import ExploreEssentials from "@/components/sections/explore-essentials";
import ProductGridLowers from "@/components/sections/product-grid-lowers";
import WorkdayEssentialsCarousel from "@/components/sections/workday-essentials-carousel";
import TrustBadges from "@/components/sections/trust-badges";
import ContactForm from "@/components/sections/contact-form";
import FooterBrand from "@/components/sections/footer-brand";
import FooterMain from "@/components/sections/footer-main";

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <AnnouncementBar />
      <Header />
      <Hero />
      <WinterEssentialsCarousel />
      <EverydayWinterCallout />
      <BrandPhilosophy />
      <ExploreEssentials />
      <ProductGridLowers />
      <WorkdayEssentialsCarousel />
      <TrustBadges />
      <ContactForm />
      <FooterBrand />
      <FooterMain />
    </main>
  );
}
