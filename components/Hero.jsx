"use client";

import { gsap, SplitText, useGSAP } from "@/lib/gsap-util";
import { useRef } from "react";

const Hero = () => {
  const containerRef = useRef(null);
  useGSAP(
    () => {
      const textSplit = SplitText.create(".text", {
        type: "words",
        linesClass: "text-line",
      });
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: ".hero-wrapper",
          start: "top center",
        },
      });

      tl.from(textSplit.words, {
        yPercent: 100,
        ease: "power2.inOut",
        duration: 1,
        stagger: 0.03,
      });
    },
    {
      scope: containerRef,
    },
  );
  return (
    <section className="py-20 lg:py-28" ref={containerRef}>
      <div className="container flex flex-col">
        {/* wrapper */}
        <div className="hero-wrapper">
          <h1 className="hero-title text">building</h1>
          <h2 className="hero-title text">impactful</h2>
          {/* wrapper */}
          <div className="flex items-center gap-6">
            <h2 className="hero-title text">digital</h2>
            <div className="hidden space-y-1 font-medium tracking-wider text-neutral-800 uppercase sm:block sm:text-2xl">
              <p className="hero-text text">freelancer</p>
              <p className="hero-text text">digital designer</p>
              <p className="hero-text text">webflow expert</p>
            </div>
          </div>

          {/* text  */}
          <h2 className="hero-title text mb-2.5">presence</h2>

          {/* sm text */}
          <div className="block space-y-1 font-medium tracking-wider text-neutral-800 uppercase sm:hidden sm:text-2xl">
            <p className="hero-text text">freelancer</p>
            <p className="hero-text text">digital designer</p>
            <p className="hero-text text">webflow expert</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
