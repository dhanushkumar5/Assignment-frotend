"use client"
import { Header } from "@/components/ui/header"
import { SlideCarousel } from "@/components/ui/slide-carousel"
import { useSlides } from "@/hooks/use-slides"

export default function HomePage() {
  const { slide, loading, error } = useSlides()

  return (
    <>
      <div className="flex min-h-screen w-full flex-col overflow-x-hidden">
        <Header />

        <section className="flex w-full justify-center px-4 py-6 sm:px-6 md:px-12">
          {loading ? (
            <div className="text-neutral-400 font-medium">Loading slides...</div>
          ) : error ? (
            <div className="text-red-500 font-medium">Error: {error}</div>
          ) : (
            <SlideCarousel slides={slide} />
          )}
        </section>
      </div>
    </>
  )
}

