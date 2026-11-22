import HeroSection from "@/components/Home/HeroSection";
import TechMarquee from "@/components/Home/TechMarquee";
import AboutHomeSection from "@/components/Home/AboutHomeSection";
import FeaturedWork from "@/components/Home/FeaturedWork";
import WhatIDo from "@/components/Home/WhatIDo";
import ContactCta from "@/components/Home/ContactCta";

const HomePage = () => {
  return (
    <>
      <HeroSection />
      <TechMarquee />
      <AboutHomeSection />
      <FeaturedWork />
      <WhatIDo />
      <ContactCta />
    </>
  );
};

export default HomePage;
