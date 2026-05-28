import Navbar from "@/components/sections/Navbar";
import Hero from "@/components/sections/Hero";
import Services from "@/components/sections/Services";
import Reviews from "@/components/sections/Reviews";
import About from "@/components/sections/About";
import FAQ from "@/components/sections/FAQ";
import Footer from "@/components/sections/Footer";
// import WhyChooseUs from "@/components/sections/WhyChooseUs";
// import AppointmentCTA from "@/components/sections/AppointmentCTA";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Reviews />
        <About />
        <FAQ />
      </main>
      <Footer />
    </>
  );
}
