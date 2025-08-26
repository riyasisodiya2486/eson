"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import LeftArrow from "@/icons/LeftArrow";
import Link from "next/link";
import SmileIcon from "@/icons/SmileIcon";
import { useLoader } from "@/store/Loader";

const LINKS = ["Work", "About", "Services", "Blog"];

export default function Navbar() {
  const { isLoaded } = useLoader();

  const navbarRef = useRef<HTMLDivElement | null>(null);
  const revealRef = useRef<HTMLDivElement | null>(null);
  const linkRefs = useRef<HTMLAnchorElement[]>([]);
  const arrowRef = useRef<HTMLSpanElement | null>(null);
  const smileRef = useRef<HTMLSpanElement | null>(null);
  const tl = useRef<gsap.core.Timeline>(null);

  // Initial states & menu timeline (run once)
  useEffect(() => {
    gsap.set(navbarRef.current, { y: -80, opacity: 0 });
    gsap.set(revealRef.current, { width: 0, opacity: 0 });
    gsap.set(linkRefs.current, { y: 15, opacity: 0 });
    gsap.set(arrowRef.current, { rotate: 0 });
    gsap.set(smileRef.current, { x: -50, rotate: -360, opacity: 0 });

    tl.current = gsap.timeline({ paused: true })
      .to(revealRef.current, {
        width: "auto",
        opacity: 1,
        duration: 0.6,
        ease: "power3.out",
      })
      .to(arrowRef.current, { rotate: 180, duration: 0.55, ease: "back.out(1.7)" }, 0)
      .to(
        linkRefs.current,
        { y: 0, opacity: 1, stagger: 0.1, duration: 0.45, ease: "power3.out" },
        0.15
      );
  }, []);

  // Reveal navbar when loader is done
  useEffect(() => {
    if (!isLoaded) return;
    gsap.to(navbarRef.current, {
      y: 0,
      opacity: 1,
      duration: 1.0,
      ease: "power4.out",
    });
  }, [isLoaded]);

  const openMenu = () => tl.current?.play();
  const closeMenu = () => tl.current?.reverse();

  const hoverSmileIn = () => {
    gsap.to(smileRef.current, {
      x: 0,
      rotate: 0,
      opacity: 1,
      duration: 0.7,
      ease: "back.out(1.7)",
    });
  };

  const hoverSmileOut = () => {
    gsap.to(smileRef.current, {
      x: -50,
      rotate: -360,
      opacity: 0,
      duration: 0.5,
      ease: "power3.in",
    });
  };

  return (
    <div
      ref={navbarRef}
      className="fixed top-0 h-20 w-full flex px-6 items-center justify-between z-50"
    >
      {/* Left button */}
      <div
        className="flex items-center gap-1 relative"
        onMouseEnter={hoverSmileIn}
        onMouseLeave={hoverSmileOut}
      >
        <button className="magnetic hoverable bg-white text-black py-2 px-4 text-xl rounded-full shadow hover:bg-primary hover:text-[#F39C12] transition cursor-pointer">
          Let's work
        </button>
        <span
          ref={smileRef}
          className="h-12 w-12 rounded-full flex items-center justify-center bg-white text-black"
        >
          <SmileIcon />
        </span>
      </div>

      {/* Center logo */}
      <div className="text-5xl font-bold logo select-none flex items-baseline gap-1">
  <h1>eson</h1>
  <span className="inline-block w-3 h-3 bg-[#F39C12] rounded-full" />
</div>


      {/* Right menu */}
      <div
        className="flex items-center gap-2 relative"
        onMouseEnter={openMenu}
        onMouseLeave={closeMenu}
      >
        <button className="bg-white text-black py-2 px-4 text-xl rounded-full shadow cursor-pointer magnetic hoverable">
          Menu
        </button>

        <span
          ref={arrowRef}
          className="bg-white text-black py-2 px-2 text-xl rounded-full shadow cursor-pointer"
        >
          <LeftArrow />
        </span>

        <div
          ref={revealRef}
          className="absolute right-0 top-0 h-12 flex items-center bg-white rounded-full border border-black/10 shadow-lg px-6 overflow-hidden whitespace-nowrap"
          style={{ width: 0 }}
        >
          <div className="flex gap-6">
            {LINKS.map((label, i) => (
              <Link
                key={label}
                href={`/${label.toLowerCase()}`}
                ref={(el) => { if (el) linkRefs.current[i] = el; }}
                className="text-base font-medium text-amber-900 hover:text-pink transition-color cursor-pointer magnetic hoverable"
              >
                {label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
