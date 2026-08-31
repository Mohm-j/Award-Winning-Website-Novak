"use client";

import { gsap, SplitText, useGSAP } from "@/lib/gsap-util";
import { useRef } from "react";
import { projectItems } from "@/data/data";
import Image from "next/image";

const Projects = () => {
  const containerRef = useRef(null);
  const projectRef = useRef([]);

  useGSAP(
    () => {
      // Heading animation

      const textSplit = SplitText.create(".text", {
        type: "words lines",
        linesClass: "text-line",
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: ".project-wrapper",
          start: "top 60%",
        },
      });

      tl.from(textSplit.words, {
        yPercent: 100,
        ease: "power2.inOut",
        duration: 1,
        stagger: 0.03,
      });

      // Project image hover animation

      projectRef.current.forEach((item) => {
        if (!item) return;

        const image = item.querySelector(".project-img");

        if (!image) return;

        const xTo = gsap.quickTo(image, "x", {
          duration: 0.4,
          ease: "power3.out",
        });

        const yTo = gsap.quickTo(image, "y", {
          duration: 0.4,
          ease: "power3.out",
        });

        const handleMove = (e) => {
          const rect = item.getBoundingClientRect();

          const x = e.clientX - rect.left - 150;
          const y = e.clientY - rect.top - 125;

          xTo(x);
          yTo(y);
        };

        const handleEnter = () => {
          gsap.to(image, {
            autoAlpha: 1,
            scale: 1,
            duration: 0.3,
            ease: "power2.out",
          });
        };

        const handleLeave = () => {
          gsap.to(image, {
            autoAlpha: 0,
            scale: 0.5,
            duration: 0.3,
            ease: "power2.out",
          });
        };

        item.addEventListener("mousemove", handleMove);
        item.addEventListener("mouseenter", handleEnter);
        item.addEventListener("mouseleave", handleLeave);

        // cleanup
        return () => {
          item.removeEventListener("mousemove", handleMove);
          item.removeEventListener("mouseenter", handleEnter);
          item.removeEventListener("mouseleave", handleLeave);
        };
      });
    },
    {
      scope: containerRef,
    },
  );

  return (
    <section className="section" ref={containerRef}>
      <div className="container space-y-14 lg:space-y-20">
        {/* title */}
        <div className="project-wrapper">
          <p className="text font-medium uppercase">Recent Projects</p>

          <h2 className="text mt-2 max-w-2xl text-4xl font-medium sm:text-5xl lg:max-w-4xl lg:text-7xl">
            Selected works that demonstrate our approach to digital craft
          </h2>
        </div>

        {/* wrapper */}
        <div className="max-w-[80%] flex-1 divide-y divide-neutral-300 border-t border-neutral-300">
          {projectItems.map((item, index) => (
            <div
              ref={(el) => {
                projectRef.current[index] = el;
              }}
              key={item.id}
              className="relative cursor-pointer p-8 transition-all hover:bg-neutral-50 hover:pl-12 focus:bg-neutral-100"
            >
              <h3 className="relative z-10 text-3xl font-medium sm:text-4xl lg:text-7xl">
                {item.title}
              </h3>

              {/* img */}
              <div className="project-img pointer-events-none absolute top-0 left-0 z-20 h-40 w-60 scale-50 opacity-0">
                <Image
                  src={item.img}
                  alt={item.title}
                  fill
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
