"use client";

import { gsap, SplitText, useGSAP } from "@/lib/gsap-util";
import { useRef } from "react";

import { processItems } from "@/data/data";

const Process = () => {
  const containerRef = useRef(null);
  useGSAP(
    () => {
      const textSplit = SplitText.create(".text", {
        type: "words lines",
        linesClass: "text-line",
      });
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: ".process-wrapper",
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
    <section className="section" ref={containerRef}>
      <div className="container">
        {/* title */}
        <div className="process-wrapper">
          <h2 className="section-title text">thoughtful</h2>
          {/* text wrapper */}
          <div className="flex items-center gap-5">
            <h2 className="section-title text">process</h2>
            <p className="text font-medium uppercase">i think a lot</p>
          </div>
        </div>
        {/* card wrapper */}
        <div className="mt-24 grid gap-6 sm:grid-cols-2 lg:mt-28 lg:grid-cols-3">
          {processItems.map((i) => (
            <div key={i.id} className="border p-6">
              {/* icon */}
              <div className="outlined-text group relative mx-auto max-w-max cursor-pointer text-[200px] leading-tight uppercase">
                <span>{i.icon}</span>
                <span className="absolute -top-2 -left-2 transition-all duration-300 group-hover:top-0 group-hover:left-0">
                  {i.icon}
                </span>
                <span className="absolute -top-4 -left-4 transition-all duration-300 group-hover:top-0 group-hover:left-0">
                  {i.icon}
                </span>
              </div>
              {/* content */}
              <div className="space-y-2">
                <div className="flex items-start gap-1.5">
                  <p className="text-neutral-500">{i.id}/</p>
                  <h3 className="card-title">{i.title}</h3>
                </div>
                <p>{i.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Process;
