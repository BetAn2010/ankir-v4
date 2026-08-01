import Hero from "@/components/sections/Hero/Hero";
import TrustBar from "@/components/sections/TrustBar/TrustBar";
import About from "@/components/sections/About/About";
import Services from "@/components/sections/Services/Services";
import Advantages from "@/components/sections/Advantages/Advantages";
import Partners from "@/components/sections/Partners/Partners";
import WorkSteps from "@/components/sections/WorkSteps/WorkSteps";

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
    </>
  );
}