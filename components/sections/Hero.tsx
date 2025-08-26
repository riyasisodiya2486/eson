"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { useLoader } from "@/store/Loader";

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { isLoaded } = useLoader();

  useEffect(() => {
    if (!isLoaded) return;

    const ctx = gsap.context(() => {
      /** --------------------
       * Headline Animations
       * -------------------- */
      gsap.from(".hero-line", {
        y: 100,
        opacity: 0,
        duration: 1.2,
        ease: "power4.out",
        stagger: 0.3,
        delay: 0.3,
      });

      gsap.to(".gradient-word", {
        backgroundPosition: "200% center",
        duration: 4,
        repeat: -1,
        ease: "linear",
      });

      gsap.fromTo(
        ".outline-word",
        { WebkitTextStrokeColor: "transparent" },
        {
          WebkitTextStrokeColor: "#fff",
          duration: 2,
          delay: 1.2,
          ease: "power2.inOut",
        }
      );

      /** --------------------
       * Shapes Animations
       * -------------------- */
      gsap.from(".hero-shape", {
        scale: 0.6,
        opacity: 0,
        y: 80,
        duration: 1.8,
        ease: "power3.out",
        stagger: 0.2,
        delay: 0.5,
      });

      gsap.utils.toArray(".hero-shape").forEach((shape: any) => {
        gsap.to(shape, {
          x: `+=${gsap.utils.random(-50, 50)}`,
          y: `+=${gsap.utils.random(-40, 40)}`,
          duration: gsap.utils.random(8, 15),
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      });

      const handleMouseMove = (e: MouseEvent) => {
        const { innerWidth, innerHeight } = window;
        const x = (e.clientX / innerWidth - 0.5) * 40;
        const y = (e.clientY / innerHeight - 0.5) * 40;

        gsap.to(".hero-shape", {
          x: (i) => x * (i % 3 === 0 ? 1.2 : 0.6),
          y: (i) => y * (i % 2 === 0 ? 1.1 : 0.5),
          duration: 1.2,
          ease: "power3.out",
        });
      };

      window.addEventListener("mousemove", handleMouseMove);
      return () => {
        window.removeEventListener("mousemove", handleMouseMove);
      };
    }, heroRef);

    return () => ctx.revert();
  }, [isLoaded]);

  return (
    <section
      ref={heroRef}
      className="relative w-full h-screen flex flex-col justify-center items-center overflow-hidden bg-black text-white px-6"
    >
      {/* Headline */}
      <h1 className="hero-headline text-center font-bold leading-tight relative z-10 glow-text">
        <span className="hero-line block text-5xl md:text-7xl">
          We Build
        </span>
        <span className="hero-line block text-5xl md:text-7xl">
          <span className="gradient-word gradient-glow bg-gradient-to-r from-green-400 via-yellow-500 to-orange-500 bg-clip-text text-transparent font-extrabold bg-[length:200%_200%]">
            Scalable
          </span>{" "}
          Software & Teams
        </span>
        <span className="hero-line block text-5xl md:text-7xl">
          That{" "}
          <span className="outline-word italic font-light text-transparent stroke-text">
            Power
          </span>{" "}
          Your Growth
        </span>
      </h1>

      {/* Subheading */}
      <p className="hero-sub mt-8 text-xm md:text-2xl tracking-wide text-gray-300 max-w-3xl text-center font-majesty  relative z-10">
        Eson helps startups and enterprises accelerate digital transformation
        with custom software solutions and on-demand resource augmentation.
      </p>

      {/* CTAs */}
      <div className="mt-10 flex gap-6 justify-center relative z-10">
        <button 
          data-cursor="Click"
          className="cta-btn hoverable px-8 py-4 rounded-full bg-white text-black font-geist font-medium shadow-lg transition-transform">
          Book a Free Consultation
        </button>
        <button 
          data-cursor="Click"
          className="cta-btn hoverable  px-8 py-4 rounded-full border border-gray-500 text-white font-geist font-medium transition-transform">
          Explore Our Services
        </button>
      </div>

      {/* Floating Shapes */}
      <div className="absolute w-56 h-56 bg-gradient-to-tr from-primary to-[#16A085] rounded-full opacity-70 blur-3xl hero-shape top-20 left-10"></div>
      <div className="absolute w-44 h-44 bg-gradient-to-tr from-white to-gray-600 rounded-full opacity-50 blur-3xl hero-shape bottom-20 left-1/4"></div>
      <div className="absolute w-64 h-64 bg-gradient-to-br from-accent to-[#E67E22] rounded-full opacity-70 blur-3xl hero-shape top-1/3 right-20"></div>
      <div className="absolute w-48 h-48 bg-gradient-to-bl from-[#9b59b6] to-[#8e44ad] rounded-full opacity-60 blur-3xl hero-shape bottom-32 right-1/3"></div>
      <div className="absolute w-40 h-40 bg-gradient-to-br from-[#3498db] to-[#2980b9] rounded-full opacity-70 blur-3xl hero-shape top-1/4 left-1/2"></div>
    </section>
  );
}
