"use client";

import { gsap, SplitText, useGSAP } from "@/lib/gsap-util";
import { useRef } from "react";

import { awards } from "@/data/data";
import Image from "next/image";

const Awards = () => {
  const containerRef = useRef(null);
  useGSAP(
    () => {
      const textSplit = SplitText.create(".text", {
        type: "words lines",
        linesClass: "text-line",
      });
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: ".awards-wrapper",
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
      <div className="">
        {/* title */}
        <div className="awards-wrapper container">
          <h2 className="section-title text">Awards &</h2>
          <h2 className="section-title text">Recognition</h2>
        </div>

        {/* wrapper */}
        <div className="mt-16 flex items-center justify-center gap-7 overflow-x-hidden py-16">
          {awards.map((i) => (
            <div key={i.id} className="shrink-0 odd:-mt-8 lg:odd:-mt-18">
              <Image src={i.img} alt={"image"} width={170} height={170} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Awards;
