import Hero from "@/components/sections/Hero/Hero";
import TrustBar from "@/components/sections/TrustBar/TrustBar";
import About from "@/components/sections/About/About";
import Services from "@/components/sections/Services/Services";
import Advantages from "@/components/sections/Advantages/Advantages";
import Partners from "@/components/sections/Partners/Partners";
import WorkSteps from "@/components/sections/WorkSteps/WorkSteps";
import Portfolio from "@/components/sections/Portfolio/Portfolio";
import FAQ from "@/components/sections/FAQ/FAQ";
import CTA from "@/components/sections/CTA/CTA";
import Contacts from "@/components/sections/Contacts/Contacts";

export default function Home() {
  return (
    <>
      <Hero />
      <TrustBar />
      <About />
      <Services />
      <Advantages />
      <Partners />
      <WorkSteps />
      <Portfolio />
      <FAQ />
      <CTA />
      <Contacts />
    </>
  );
}