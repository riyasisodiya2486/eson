"use client";
import Loader from "@/components/Loader";
import Navbar from "@/components/Navbar";
import Hero from "@/components/sections/Hero";
import WhyChooseEson from "@/components/sections/WhyChooseUs";
import { useLoader } from "@/store/Loader";

export default function HomePage() {
  const { isLoaded } = useLoader();

  return (
    <main className="bg-[#0a0a0a] text-white min-h-screen">
      {!isLoaded ? <Loader /> : (
        <>
          <Navbar />
          <Hero />
          <WhyChooseEson/>
        </>
      )}
    </main>
  );
}


