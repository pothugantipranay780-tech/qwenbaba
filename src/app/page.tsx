import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { SignatureDishes } from "@/components/SignatureDishes";
import { MenuExperience } from "@/components/MenuExperience";
import { Gallery } from "@/components/Gallery";
import { Testimonials } from "@/components/Testimonials";
import { LocationContact } from "@/components/LocationContact";
import { WhatsAppButton } from "@/components/WhatsAppButton";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <SignatureDishes />
      <MenuExperience />
      <Gallery />
      <Testimonials />
      <LocationContact />
      <WhatsAppButton />
    </>
  );
}
