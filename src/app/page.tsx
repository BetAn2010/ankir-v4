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
import Reviews from "@/components/sections/Reviews/Reviews";
import Statistics from "@/components/sections/Statistics/Statistics";
import HeroStats from "@/components/sections/Hero/HeroStats";

export default function Home() {
  return (
    <>
      <Hero />
      <HeroStats />
      <TrustBar />
      <About />
      <Services />
      <Advantages />
      <Statistics />
      <Partners />
      <WorkSteps />
      <Portfolio />
      <Reviews />
      <FAQ />
      <CTA />
      <Contacts />
    </>
  );
}