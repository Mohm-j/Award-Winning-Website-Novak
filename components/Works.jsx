"use client";
import { workSecItems } from "@/data/data";
import Image from "next/image";

import { gsap, SplitText, useGSAP } from "@/lib/gsap-util";
import { useRef } from "react";

const Works = () => {
  const containerRef = useRef(null);
  useGSAP(
    () => {
      const textSplit = SplitText.create(".text", {
        type: "words lines",
        linesClass: "text-line",
      });
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: ".works-wrapper",
          start: "top 60%",
        },
      });

      tl.from(textSplit.words, {
        yPercent: 100,
        ease: "power2.inOut",
        duration: 1,
        stagger: 0.03,
      });

      gsap.to(".section-img", {
        duration: 1,
        stagger: 0.7,
        clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
        scrollTrigger: {
          trigger: ".work-section-wrapper",
          start: "top center",
        },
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
        <div className="works-wrapper flex flex-wrap items-center justify-between gap-6">
          {/* text wrapper */}
          <div className="">
            <h2 className="section-title text">selected</h2>
            <h2 className="section-title text">Work</h2>
          </div>
          {/* text wrapper */}
          <div className="font-medium uppercase sm:text-2xl">
            <p className="text">selected</p>
            <p className="text">Works and Projects</p>
          </div>
        </div>
        {/* wrapper */}
        <div className="work-section-wrapper mt-24 space-y-32 lg:mt-36 lg:space-y-44">
          {workSecItems.map((i) => (
            <div
              key={i.id}
              className="group flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-center lg:gap-8 xl:gap-16"
            >
              {/* content */}
              <div className="space-y-1.5">
                <h3 className="text text-4xl font-medium uppercase">
                  {" "}
                  {i.title}
                </h3>
                <p className="text max-w-md">{i.text}</p>
              </div>
              {/* image */}
              <div
                className="section-img lg:group-nth-[2]:order-first"
                style={{ clipPath: "polygon(0% 0%, 0% 0%, 0% 100%, 0% 100%)" }}
              >
                <Image src={i.img} alt={i.title} width={583} height={260} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Works;
