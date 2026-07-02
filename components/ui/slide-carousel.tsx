"use client"

import * as React from "react"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import { Slide } from "@/hooks/use-slides"
import Link from "next/link"
import Image from "next/image"

interface SlideCarouselProps {
  slides: Slide[]
}

export function SlideCarousel({ slides }: SlideCarouselProps) {
  return (
    <div className="relative w-full max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-2">
      <Carousel
        opts={{
          align: "start",
          loop: false,
        }}
        className="w-full group/carousel"
      >
        <CarouselContent className="-ml-4 md:-ml-6">
          {slides.map((slide) => (
            <CarouselItem
              key={slide.id}
              className="pl-4 md:pl-6 basis-[88%] sm:basis-[48%] lg:basis-[45%] xl:basis-[38%] shrink-0 grow-0"
            >
              <Link
                href={`/slides/${slide.id}`}
                target="_blank"
                className="block group relative w-full aspect-[4/5] sm:aspect-[1/1.2] md:h-[550px] lg:h-[600px] overflow-hidden rounded-[32px] md:rounded-[40px] bg-neutral-950 border border-neutral-900 shadow-xl transition-all duration-500 hover:shadow-2xl hover:scale-[1.005]"
              >
                {/* Full-bleed background image */}
                <div className="absolute inset-0 w-full h-full">
                  <Image
                    src={slide.image_url}
                    alt={slide.title}
                    fill
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 45vw, 40vw"
                    priority
                  />
                </div>

                {/* Soft top gradient overlay to protect text readability */}
                <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/25 to-transparent pointer-events-none z-10" />

                {/* Card overlay content */}
                <div className="absolute inset-0 flex flex-col justify-between p-6 sm:p-8 md:p-10 z-20">
                  {/* Top content: Category pill & description */}
                  <div className="flex flex-col items-start gap-4">
                    {slide.prompt && (
                      <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-[#0B0C0E]/90 backdrop-blur-md text-white text-xs sm:text-sm font-medium tracking-wide">
                        {slide.prompt}
                      </span>
                    )}
                    <h3 className="text-white text-lg sm:text-xl md:text-[22px] font-semibold leading-[1.3] tracking-tight text-left max-w-[90%] font-sans drop-shadow-sm line-clamp-4">
                      {slide.short_description}
                    </h3>
                  </div>
                </div>
              </Link>
            </CarouselItem>
          ))}
        </CarouselContent>

        {/* Premium navigation arrows positioned absolute outer relative to container */}
        <div className="absolute top-1/2 -left-4 -translate-y-1/2 z-30 opacity-0 group-hover/carousel:opacity-100 transition-opacity duration-300 hidden md:block">
          <CarouselPrevious className="h-12 w-12 rounded-full border border-neutral-800 bg-black/50 text-white backdrop-blur-sm hover:bg-neutral-900 transition-colors" />
        </div>
        <div className="absolute top-1/2 -right-4 -translate-y-1/2 z-30 opacity-0 group-hover/carousel:opacity-100 transition-opacity duration-300 hidden md:block">
          <CarouselNext className="h-12 w-12 rounded-full border border-neutral-800 bg-black/50 text-white backdrop-blur-sm hover:bg-neutral-900 transition-colors" />
        </div>
      </Carousel>
    </div>
  )
}
