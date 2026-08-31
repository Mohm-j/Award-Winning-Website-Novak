"use client";

import { gsap, SplitText, useGSAP } from "@/lib/gsap-util";
import { useRef } from "react";

const About = () => {
  const containerRef = useRef(null);
  useGSAP(
    () => {
      const textSplit = SplitText.create(".text", {
        type: "words lines",
        linesClass: "text-line",
      });
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: ".about-wrapper",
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
    <section className="pt-20 sm:pt-24" ref={containerRef}>
      <div className="container flex justify-end-safe">
        {/* wrapper */}
        <div className="about-wrapper w-full max-w-5xl">
          {/* text wrapper */}
          <div className="flex flex-col md:flex-row md:items-center">
            <p className="text mb-2 overflow-hidden text-xl font-medium uppercase sm:mb-0 md:px-7">
              about
            </p>
            <h2 className="text overflow-hidden text-xl sm:text-2xl lg:text-5xl">
              Kai Novak is an independent
            </h2>
          </div>
          {/* text wrapper */}
          <div className="text text-xl sm:text-2xl lg:text-5xl">
            <p>
              designer focused on crafting immersive digital experiences. They
              believe every project is an opportunity to deliver a unique and
              memorable digital experience that delights users and builds brand
              equity.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
