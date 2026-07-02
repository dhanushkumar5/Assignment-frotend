"use client"

import * as React from "react"
import { useSlides } from "@/hooks/use-slides"
import Image from "next/image"
import Link from "next/link"
import { ChevronLeft } from "lucide-react"
import { Header } from "@/components/ui/header"

interface SlideDetailPageProps {
  params: Promise<{ id: string }>
}

export default function SlideDetailPage({ params }: SlideDetailPageProps) {
  const { slide: slides, loading, error } = useSlides()
  const { id } = React.use(params)

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background text-muted-foreground">
        <div className="flex flex-col items-center gap-2">
          <div className="h-6 w-6 animate-spin rounded-full border-2 border-muted border-t-foreground" />
          <span>Loading details...</span>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background text-destructive">
        Error: {error}
      </div>
    )
  }

  const slideId = parseInt(id, 10)
  const slide = slides.find((s) => s.id === slideId)

  if (!slide) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-background text-muted-foreground">
        <div>Slide not found.</div>
        <Link href="/" className="font-medium text-foreground hover:underline">
          Back to Home
        </Link>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background pb-24 text-foreground">
      <div className="max-full px-4 sm:px-6 lg:px-8">
        <Header />

        <main className="mt-8 space-y-8">
          {/* Category Pill */}

          {/* Title */}
          {/* <h1 className="text-3xl leading-tight font-bold tracking-tight sm:text-4xl md:text-5xl">
            {slide.title}
          </h1> */}

          <div className="space-y-8">
            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[32px] border border-border bg-muted">
              <Image
                src={slide.image_url}
                alt={slide.title}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 896px"
                priority
              />
            </div>

            {/* Content container with max-width and centered margin */}
            <div className="mx-auto max-w-5xl space-y-8 px-4 sm:px-6">
              {slide.prompt && (
                <div className="flex">
                  <span className="inline-flex items-center rounded-full border border-border bg-black px-4 py-1.5 text-xs font-medium tracking-wide text-white sm:text-sm dark:bg-white dark:text-black">
                    {slide.prompt}
                  </span>
                </div>
              )}

              {/* Short Description / Intro */}
              <p className="font-sans text-[28px] leading-[42px] font-bold text-[#000000] not-italic sm:text-[45px] sm:leading-[70px] dark:text-white">
                {slide.short_description}
              </p>

              {/* Content */}
              <div className="prose dark:prose-invert max-w-none space-y-6 pt-4 font-sans text-[20px] leading-[36px] font-medium whitespace-pre-line text-[#000000] sm:text-[32px] sm:leading-[62px] dark:text-white">
                {slide.content}
              </div>
            </div>
          </div>
          {/* Featured Image */}
        </main>
      </div>
    </div>
  )
}
