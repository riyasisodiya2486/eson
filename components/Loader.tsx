"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import Smiley from "./Smiley";
import { useLoader } from "@/store/Loader";

export default function Loader() {
  const { setLoaded } = useLoader();
  const [show, setShow] = useState(true);

  const loaderRef = useRef<HTMLDivElement>(null);
  const groupRef = useRef<HTMLDivElement>(null);
  const smileyRef = useRef<HTMLDivElement>(null);
  const smileyFaceRef = useRef<HTMLDivElement>(null);
  const dotTargetRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    // initial states
    gsap.set(smileyRef.current, {
      x: "-100vw",
      rotate: -720,
      scale: 0.9,
      borderRadius: 0,
      backgroundColor: "transparent",
      transformOrigin: "50% 50%",
    });
    gsap.set(smileyFaceRef.current, { autoAlpha: 1 });
    gsap.set(".letter", { opacity: 0, y: 40 });

    const toTarget = () => {
      const s = smileyRef.current!;
      const t = dotTargetRef.current!;
      const sr = s.getBoundingClientRect();
      const tr = t.getBoundingClientRect();
      return {
        dx: tr.left + tr.width / 2 - (sr.left + sr.width / 2),
        dy: tr.top + tr.height / 2 - (sr.top + sr.height / 2),
        scale: tr.width / sr.width,
      };
    };

    const tl = gsap.timeline({
      defaults: { ease: "power3.out" },
      onComplete: () => {
        // Fade out loader overlay, THEN release the app
        gsap.to(loaderRef.current, {
          opacity: 0,
          duration: 0.6,
          ease: "power2.out",
          onComplete: () => {
            setShow(false);     // remove overlay DOM
            setLoaded(true);    // now Hero & Navbar can animate
          },
        });
      },
    });

    tl.to(smileyRef.current, {
      x: 0,
      rotate: 0,
      scale: 1,
      duration: 1.8,
      ease: "back.out(1.7)",
    })
      .to(
        smileyRef.current,
        { scale: 1.1, duration: 0.2, yoyo: true, repeat: 1, ease: "power1.inOut" },
        "-=0.4"
      )
      .to(
        ".letter",
        { opacity: 1, y: 0, duration: 0.7, stagger: 0.12, ease: "back.out(1.4)" },
        "-=0.6"
      )
      .to({}, { duration: 0.3 }) // tiny pause
      .addLabel("lift")
      .to(
        groupRef.current,
        {
          y: "-80vh",
          scale: 0.6,
          x: () => {
            const groupRect = groupRef.current!.getBoundingClientRect();
            const loaderRect = loaderRef.current!.getBoundingClientRect();
            return loaderRect.width / 2 - (groupRect.left + groupRect.width / 2);
          },
          duration: 1.5,
          ease: "power4.inOut",
        },
        "lift"
      )
      .to(
        smileyFaceRef.current,
        { autoAlpha: 0, duration: 0.4, ease: "power2.out" },
        "lift+=0.1"
      )
      .to(
        smileyRef.current,
        {
          x: () => toTarget().dx,
          y: () => toTarget().dy,
          scale: () => toTarget().scale,
          borderRadius: "9999px",
          backgroundColor: "#F39C12",
          duration: 1.1,
          ease: "power3.inOut",
        },
        "lift+=0.1"
      );
  }, [setLoaded]);

  if (!show) return null;

  return (
    <div
      ref={loaderRef}
      className="fixed inset-0 flex items-center justify-center bg-black text-white z-[9999]"
    >
      {/* row: eson + smiley */}
      <div ref={groupRef} className="flex flex-row items-center gap-4">
        <div className="flex items-baseline gap-2 text-9xl font-bold overflow-hidden">
          {["e", "s", "o", "n"].map((c, i) => (
            <span key={i} className="letter inline-block">
              {c}
            </span>
          ))}
          {/* invisible target that defines where the final dot should sit */}
          <span
            ref={dotTargetRef}
            className="inline-block align-[0]"
            style={{ width: "0.22em", height: "0.22em", opacity: 0 }}
          />
        </div>

        {/* smiley that morphs into the dot */}
        <div ref={smileyRef} className="w-32 h-32 flex items-center justify-center relative">
          <div ref={smileyFaceRef} className="absolute inset-0 flex items-center justify-center">
            <Smiley />
          </div>
        </div>
      </div>
    </div>
  );
}
