"use client";

import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, EffectFade } from "swiper/modules";
import Image from "next/image";
import { HeroSectionData } from "@/lib/types/hero";
import { getOptimizedImageUrl } from "@/lib/imageOptimization";

interface HeroProps {
  data?: HeroSectionData;
}

const defaultImages = [
  {
    src: "/hero/1.jpg",
    alt: "Shondhikkhon Wedding Couple Walking in Outdoor Nature Setting",
  },
  {
    src: "/hero/2.jpg",
    alt: "Happy Bride and Groom Smiling During Wedding Ceremony",
  },
  { src: "/hero/3.jpg", alt: "Beautiful Wedding Photography and Details" },
  { src: "/hero/4.jpg", alt: "Beautiful Wedding Photography and Details" },
];

const Hero: React.FC<HeroProps> = ({ data }) => {
  const subtitle = data?.subtitle || "Travel & Sports Photography";
  const title = data?.title || "The Story";
  const description =
    data?.description ||
    "Capturing your eternal moments with cinematic elegance.";
  const buttonText = data?.buttonText || "Book Us";
  const buttonLink = data?.buttonLink || "#book-us";
  const images =
    data?.images && data.images.length > 0 ? data.images : defaultImages;

  return (
    <div
      className="relative w-full mt-[72px] h-[54svh] min-h-[360px] max-h-[460px] sm:h-auto sm:aspect-video sm:min-h-[400px] sm:max-h-[calc(100svh-72px)] lg:aspect-auto lg:h-[calc(100svh-72px)] lg:min-h-[500px] lg:max-h-[56.25vw] overflow-hidden font-serif bg-neutral-950"
      aria-label="Hero Image Slider"
    >
      {/* Full-width 16:9 responsive Swiper slider */}
      <Swiper
        modules={[Autoplay, Pagination, EffectFade]}
        autoplay={{ delay: 3500, disableOnInteraction: false }}
        pagination={{
          clickable: true,
          bulletClass: "swiper-pagination-bullet custom-bullet",
          bulletActiveClass:
            "swiper-pagination-bullet-active custom-bullet-active",
        }}
        effect="fade"
        fadeEffect={{ crossFade: true }}
        speed={1000}
        loop={images.length > 1}
        className="w-full h-full hero-swiper"
      >
        {images.map((image, index) => (
          <SwiperSlide
            key={index}
            className="relative w-full h-full bg-neutral-950 overflow-hidden"
          >
            <Image
              src={getOptimizedImageUrl(image.src, 1920)}
              alt={image.alt || title}
              fill
              /* Only first image gets preload for fast LCP */
              preload={index === 0}
              sizes="100vw"
              quality={80}
              className="object-cover object-center"
            />
            {/* Dark overlay */}
            <div
              className="absolute inset-0 bg-black/30 pointer-events-none"
              aria-hidden="true"
            />
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Hero text overlay */}
      <div className="absolute inset-0 pt-6 pb-12 sm:pt-8 sm:pb-16 z-10 flex flex-col items-center justify-center text-center px-6 pointer-events-none">
        <p className="text-[11px] sm:text-xs md:text-sm tracking-[0.35em] sm:tracking-[0.4em] uppercase text-yellow-400 mb-2 sm:mb-4 font-sans font-semibold">
          {subtitle}
        </p>
        <h1 className="text-4xl sm:text-5xl md:text-7xl xl:text-8xl font-serif font-light text-yellow-400 leading-tight drop-shadow-md">
          {title}
        </h1>
        <div className="w-16 h-px bg-yellow-400 my-4 sm:my-6" />
        <p className="text-sm sm:text-base md:text-lg text-slate-200 font-sans font-light max-w-md">
          {description}
        </p>
        <a
          href={buttonLink}
          className="pointer-events-auto mt-6 sm:mt-8 lg:mt-10 px-8 sm:px-10 py-3 sm:py-3.5 bg-yellow-400 hover:bg-yellow-500 text-slate-950 text-xs tracking-widest uppercase font-sans font-bold transition-all duration-300 rounded-sm shadow-xl shadow-yellow-500/10"
        >
          {buttonText}
        </a>
      </div>
    </div>
  );
};

export default Hero;
