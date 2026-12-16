import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import Education from "@/components/sections/Education";
import Experience from "@/components/sections/Experience";
import Projects from "@/components/sections/Projects";
import Skills from "@/components/sections/Skills";
import Research from "@/components/sections/Research";
import Certifications from "@/components/sections/Certifications";
import Leadership from "@/components/sections/Leadership";
import Contact from "@/components/sections/Contact";
import { personal } from "@/data/personal";
import { getCvUrl } from "@/lib/documents";

export default function Home() {
  const cvUrl = getCvUrl();

  return (
    <>
      <a href="#main-content" className="skip-link">Skip to content</a>
      <Navbar name={personal.name} />
      <main id="main-content" tabIndex={-1}>
        <Hero cvUrl={cvUrl} />
        <Education />
        <Experience />
        <Projects />
        <Skills />
        <Research />
        <Certifications />
        <Leadership />
        <Contact cvUrl={cvUrl} />
      </main>
      <Footer />
    </>
  );
}
