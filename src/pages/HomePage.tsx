import { About } from "@/sections/About";
import { Conditions } from "@/sections/Conditions";
import { Contact } from "@/sections/Contact";
import { Delivery } from "@/sections/Delivery";
import { Faq } from "@/sections/Faq";
import { Gallery } from "@/sections/Gallery";
import { Hero } from "@/sections/Hero";
import { HowItWorks } from "@/sections/HowItWorks";
import { Kits } from "@/sections/Kits";

export function HomePage() {
  return (
    <>
      <Hero />
      <Kits />
      <Gallery />
      <HowItWorks />
      <About />
      <Conditions />
      <Delivery />
      <Faq />
      <Contact />
    </>
  );
}
