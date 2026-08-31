"use client";
import { navItems } from "@/data/data";
import Link from "next/link";
import { useGSAP, gsap, ScrollTrigger } from "@/lib/gsap-util";

const Header = () => {
  useGSAP(() => {
    const showAnim = gsap.timeline({ paused: true }).fromTo(
      "header",
      {
        yPercent: 0,
      },
      {
        yPercent: -100,
        duration: 0.3,
        ease: "power2.inOut",
      },
    );

    ScrollTrigger.create({
      start: "top top",
      end: "max",
      onUpdate: (self) => {
        self.direction === 1 ? showAnim.play() : showAnim.reverse();
      },
    });
  }, {});
  return (
    <header className="sticky top-0 left-0 z-50 w-full bg-white/40 py-4 backdrop-blur-md">
      <div className="container flex items-center justify-between">
        {/* Logo */}
        <Link href={"/"} className="text-2xl font-bold sm:text-3xl">
          Novak
        </Link>
        {/* nav list */}
        <nav className="flex items-center gap-5">
          <ul className="flex flex-col sm:flex-row sm:items-center sm:gap-5">
            {navItems.map((i) => (
              <li key={i.id}>
                <Link
                  href={i.href}
                  className="font-medium uppercase transition-opacity hover:opacity-65"
                >
                  {i.label}
                </Link>
              </li>
            ))}
          </ul>
          <button className="hidden rounded-lg bg-neutral-900 px-5 py-3 text-white uppercase transition-opacity hover:opacity-85 focus:opacity-85 md:block">
            Watch tutorial
          </button>
        </nav>
      </div>
    </header>
  );
};

export default Header;
