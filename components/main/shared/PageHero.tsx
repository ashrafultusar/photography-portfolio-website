import React from 'react';
import Image from 'next/image';
import { getOptimizedImageUrl } from '@/lib/imageOptimization';

interface PageHeroProps {
    eyebrow: string;
    heading: string;
    subtext?: string;
    bgImage?: string;
}

const PageHero = ({ eyebrow, heading, subtext, bgImage }: PageHeroProps) => {
    const isKnownImageHost =
        !!bgImage &&
        (bgImage.startsWith('/') ||
            bgImage.startsWith('data:image/') ||
            bgImage.startsWith('blob:') ||
            bgImage.includes('res.cloudinary.com') ||
            bgImage.includes('images.unsplash.com'));

    const resolvedBgImage = bgImage ? getOptimizedImageUrl(bgImage, 1920) : '';

    return (
        <section
            className={`relative w-full mt-[72px] flex items-center justify-center text-center overflow-hidden ${
                bgImage
                    ? 'min-h-[220px] sm:min-h-0 bg-slate-950'
                    : 'h-72 md:h-96 bg-[#e2e8f0]'
            }`}
            aria-label={`${heading} Page Hero`}
        >
            {/* Full-frame uncropped background */}
            {bgImage && (
                <>
                    <Image
                        src={resolvedBgImage}
                        alt=""
                        aria-hidden="true"
                        fill
                        sizes="100vw"
                        quality={75}
                        unoptimized={!isKnownImageHost}
                        className="object-cover object-center scale-110 blur-2xl opacity-45 brightness-75 pointer-events-none select-none"
                    />
                    <Image
                        src={resolvedBgImage}
                        alt=""
                        aria-hidden="true"
                        width={1920}
                        height={720}
                        preload
                        sizes="100vw"
                        quality={80}
                        unoptimized={!isKnownImageHost}
                        className="relative z-10 w-full h-auto max-h-[80svh] object-contain object-center pointer-events-none select-none"
                    />
                </>
            )}

            {/* Dark overlay */}
            <div className="absolute inset-0 z-20 bg-slate-950/50 pointer-events-none" aria-hidden="true" />

            {/* Decorative top border */}
            <div className="absolute top-0 left-0 right-0 z-20 h-px bg-gradient-to-r from-transparent via-amber-500/60 to-transparent" />

            {/* Content */}
            <div className="absolute inset-0 z-30 flex flex-col items-center justify-center px-6 py-6 sm:py-8">
                <p className="text-[10px] sm:text-xs tracking-[0.3em] sm:tracking-[0.35em] uppercase text-amber-400 font-sans font-bold mb-1.5 sm:mb-3">
                    {eyebrow}
                </p>
                <h1 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-amber-400 leading-tight">
                    {heading}
                </h1>
                {subtext && (
                    <p className="mt-2 sm:mt-4 text-slate-100 font-sans text-xs sm:text-sm md:text-base max-w-xl mx-auto font-medium line-clamp-3 sm:line-clamp-none">
                        {subtext}
                    </p>
                )}
                <div className="w-12 sm:w-16 h-1 bg-amber-400 mx-auto mt-3 sm:mt-6 rounded-full" />
            </div>
        </section>
    );
};

export default PageHero;
