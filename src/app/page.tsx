import Navbar from "@/components/Navbar";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Psychology from "@/components/sections/Psychology";
import Framework from "@/components/sections/Framework";
import CurrentWork from "@/components/sections/CurrentWork";
import Experience from "@/components/sections/Experience";
import Content from "@/components/sections/Content";
import Certifications from "@/components/sections/Certifications";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="bg-background min-h-screen text-foreground selection:bg-primary/30 font-sans overflow-x-hidden">
      <Navbar />
      <Hero />
      <About />
      <Psychology />
      <Framework />
      <CurrentWork />
      <Experience />
      <Content />
      <Certifications />
      <Contact />
      <Footer />
    </main>
  );
}
