import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { FeaturedProjects } from "@/components/sections/FeaturedProjects";
import { Hero } from "@/components/sections/Hero";
import { Services } from "@/components/sections/Services";
import { SocialProof } from "@/components/sections/SocialProof";
import { TechStack } from "@/components/sections/TechStack";

export default function Home() {
  return (
    <>
      <Hero />
      <SocialProof />
      <FeaturedProjects />
      <TechStack />
      <Services />
      <About />
      <Contact />
    </>
  );
}
