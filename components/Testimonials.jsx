"use client";

import { gsap, SplitText, useGSAP } from "@/lib/gsap-util";
import { useRef } from "react";

import { testimonialsItems } from "@/data/data";
import { ArrowBigLeft, ArrowBigRight } from "lucide-react";
import Image from "next/image";

const Testimonials = () => {
  const containerRef = useRef(null);
  useGSAP(
    () => {
      const textSplit = SplitText.create(".text", {
        type: "words lines",
        linesClass: "text-line",
      });
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: ".testimonials-wrapper",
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
      <div className="testimonials-wrapper container">
        {/* title */}
        <div className="sm:mx-auto">
          {/* text wrapper */}
          <div className="flex items-end gap-5">
            <h2 className="section-title text">What</h2>
            <p className="text hidden max-w-60 font-medium uppercase md:block">
              Over time, some of them have become friends them friends today
            </p>
          </div>
          <h2 className="section-title text">people say</h2>
          {/* sm text */}
          <p className="text mt-2 max-w-96 font-medium uppercase md:hidden">
            Over time, some of them have become friends them friends today
          </p>
        </div>
        {/* wrapper */}
        <div className="mt-16 border lg:mt-24">
          {testimonialsItems.map((i) => (
            <div key={i.id} className="divide-y">
              {/* wrapper */}
              <div className="grid gap-5 p-6 lg:grid-cols-[0.7fr_1fr] lg:items-center">
                {/* image */}
                <div className="mx-auto h-100 w-full max-w-115">
                  <Image
                    src={i.img}
                    alt={i.name}
                    width={640}
                    height={965}
                    className="h-full w-full object-cover"
                  />
                </div>
                {/* content */}
                <div className="border-t lg:border-t-0 lg:border-l lg:pl-4">
                  {/* info */}
                  <div className="grid gap-3 px-2 py-5 md:grid-cols-2">
                    <p className="text-lg uppercase">
                      <span className="font-medium">name: </span>
                      {i.name}
                    </p>
                    <p className="text-lg uppercase">
                      <span className="font-medium">role: </span>
                      {i.role}
                    </p>
                    <p className="text-lg uppercase">
                      <span className="font-medium">company: </span>
                      {i.company}
                    </p>
                    <p className="text-lg uppercase">
                      <span className="font-medium">project: </span>
                      {i.project}
                    </p>
                  </div>
                  {/* text */}
                  <p className="text-xl text-balance sm:text-2xl">{i.desc}</p>
                </div>
              </div>
              {/* wrapper */}
              <div className="flex items-center justify-between">
                <button>
                  <ArrowBigLeft
                    size={40}
                    className="text-neutral-900 transition-colors hover:fill-neutral-900"
                  />
                </button>
                <span>01/05</span>
                <button>
                  <ArrowBigRight
                    size={40}
                    className="text-neutral-900 transition-colors hover:fill-neutral-900"
                  />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
