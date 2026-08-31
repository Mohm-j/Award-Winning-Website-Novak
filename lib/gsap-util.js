"use client";

import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

// gsap.registerPlugin(useGSAP,ScrollTrigger,SplitText);

// gsap.registerPlugin(ScrollTrigger,SplitText);



if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);
}

export { gsap, SplitText, ScrollTrigger, useGSAP };
