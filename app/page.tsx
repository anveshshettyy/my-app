import Image from "next/image";   
import Navbar from "./Navbar";
import HeroSection from "./HeroSection";
import AboutUs from "./AboutUs";
import Services from "./Services";
import Testimonials from "./Testimonials";

export default function Home() {
  return (
    <main className="">
      
      <HeroSection />
      <AboutUs />
      <Services />
      <Testimonials />
    </main>
  );
}
