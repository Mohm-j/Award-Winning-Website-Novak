import SmoothScroll from "@/components/SmoothScroll";

import About from "@/components/About";
import Awards from "@/components/Awards";
import Hero from "@/components/Hero";
import Process from "@/components/Process";
import Projects from "@/components/Projects";
import Testimonials from "@/components/Testimonials";
import Works from "@/components/Works";
import WorkWith from "@/components/WorkWith";

const Home = () => {
  return (
    <SmoothScroll>
      <Hero />
      <About />
      <Works />
      <Projects />
      <Process />
      <Awards />
      <Testimonials />
      <WorkWith />
    </SmoothScroll>
  );
};

export default Home;
