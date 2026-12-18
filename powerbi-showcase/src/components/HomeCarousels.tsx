"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { dashboardCarouselSlides, clientLogos } from "@/data/homeData";

export function DashboardCarousel() {
  const [startIndex, setStartIndex] = useState(0);
  const visibleCount = 3;
  const total = dashboardCarouselSlides.length;

  useEffect(() => {
    const timer = setInterval(() => {
      setStartIndex((prev) => (prev + 1) % total);
    }, 3000);
    return () => clearInterval(timer);
  }, [total]);

  const handlePrev = () => {
    setStartIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    setStartIndex((prev) => (prev + 1) % total);
  };

  const visibleSlides = Array.from({ length: visibleCount }, (_, offset) => {
    return dashboardCarouselSlides[(startIndex + offset) % total];
  });

  return (
    <div className="relative w-full overflow-hidden py-8 bg-[#f8f9fa]">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 px-4 md:px-8">
        {visibleSlides.map((slide, idx) => (
          <Link
            key={`${slide.alt}-${idx}`}
            href="/power-bi-showcase"
            className="block overflow-hidden rounded border border-gray-200 bg-white shadow-sm hover:shadow-md transition-shadow"
          >
            <Image
              src={slide.src}
              alt={slide.alt}
              width={768}
              height={428}
              className="w-full h-auto object-cover"
            />
          </Link>
        ))}
      </div>

      <button
        type="button"
        onClick={handlePrev}
        aria-label="Previous slide"
        className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/50 hover:bg-black/75 text-white flex items-center justify-center cursor-pointer"
      >
        <ChevronLeft size={22} />
      </button>
      <button
        type="button"
        onClick={handleNext}
        aria-label="Next slide"
        className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/50 hover:bg-black/75 text-white flex items-center justify-center cursor-pointer"
      >
        <ChevronRight size={22} />
      </button>
    </div>
  );
}

export function ClientLogosCarousel() {
  const [startIndex, setStartIndex] = useState(0);
  const visibleCount = 8;
  const total = clientLogos.length;

  useEffect(() => {
    const timer = setInterval(() => {
      setStartIndex((prev) => (prev + 1) % total);
    }, 2500);
    return () => clearInterval(timer);
  }, [total]);

  const handlePrev = () => {
    setStartIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    setStartIndex((prev) => (prev + 1) % total);
  };

  const visibleLogos = Array.from({ length: visibleCount }, (_, offset) => {
    return clientLogos[(startIndex + offset) % total];
  });

  return (
    <div className="relative w-full py-10 bg-white border-t border-gray-100">
      <div className="max-w-[1400px] mx-auto px-12 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4 items-center">
        {visibleLogos.map((logo, idx) => (
          <div
            key={`${logo.alt}-${idx}`}
            className="flex items-center justify-center h-24 p-2"
          >
            <Image
              src={logo.src}
              alt={logo.alt}
              width={150}
              height={120}
              className="max-h-20 w-auto object-contain grayscale hover:grayscale-0 transition-all"
            />
          </div>
        ))}
      </div>

      <button
        type="button"
        onClick={handlePrev}
        aria-label="Previous client"
        className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-gray-200 hover:bg-gray-300 text-[#3a3a3a] flex items-center justify-center cursor-pointer"
      >
        <ChevronLeft size={20} />
      </button>
      <button
        type="button"
        onClick={handleNext}
        aria-label="Next client"
        className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-gray-200 hover:bg-gray-300 text-[#3a3a3a] flex items-center justify-center cursor-pointer"
      >
        <ChevronRight size={20} />
      </button>
    </div>
  );
}
