import Work from "@/components/Work";
import About from "@/components/About";
import Projects from "@/components/Projects";
import More from "@/components/More";
import Contact from "@/components/Contact";
import Hero from "@/components/Hero";


export default function Home() {
  return (
    <>
      <Hero/>
      {/* <Work/> */}
      <About/>
      <Projects/>
      <More/>
      <Contact/>
    </>
  );
}
