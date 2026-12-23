'use client'

import Image from 'next/image'
import { useState } from 'react'
import { Play } from 'lucide-react'

import { stories } from '@/data/testimonials'
import { siteContact } from '@/data/site'
import { cn } from '@/lib/utils'

function MetaLine({ meta, className }: { meta: string; className?: string }) {
  const prefix = 'InvestoXpert in '
  if (meta.startsWith(prefix)) {
    return (
      <span className={className}>
        {prefix}
        <span className="text-brand">{meta.slice(prefix.length)}</span>
      </span>
    )
  }
  return <span className={className}>{meta}</span>
}

export function TestimonialsSection() {
  const [active, setActive] = useState(0)
  const [playing, setPlaying] = useState(false)
  const story = stories[active]
  const others = stories
    .map((item, index) => ({ item, index }))
    .filter(({ index }) => index !== active)

  function select(index: number) {
    setActive(index)
    setPlaying(false)
  }

  return (
    <section aria-labelledby="stories-heading" className="bg-night py-16 text-white lg:py-20">
      <div className="container-page grid gap-10 lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1.55fr)_minmax(0,0.92fr)] lg:items-center lg:gap-8">
        <div>
          <p className="text-[16px] font-normal tracking-[0.03em] text-white/95 uppercase lg:text-[19px]">
            VIDEO TESTIMONIALS
          </p>
          <h2
            id="stories-heading"
            className="mt-2 text-[27px] leading-[1.2] font-light tracking-tight lg:text-[29px]"
          >
            Their Stories
            <br />
            Say It Best
          </h2>
          <p className="mt-5 max-w-[240px] text-[14px] leading-relaxed text-white/85 lg:text-[14.5px]">
            Hear from the families and investors who trusted us with one of life&apos;s most
            important decisions.
          </p>
          <a
            href={siteContact.youtube}
            target="_blank"
            rel="noreferrer"
            className="mt-6 inline-flex items-center gap-4 text-[16px] font-medium text-white transition-colors hover:text-white/80"
          >
            <span className="flex size-12 items-center justify-center rounded-full bg-[#2b3531]">
              <Play aria-hidden="true" className="ml-0.5 size-5 fill-white text-white" />
            </span>
            Watch All Stories
          </a>
        </div>

        <div>
          <figure className="overflow-hidden rounded-xl border border-white/15 bg-night-card">
            <div className="relative aspect-[365/160] w-full">
              {playing && story.videoId ? (
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${story.videoId}?autoplay=1&rel=0&modestbranding=1`}
                  title={`Video testimonial from ${story.name}`}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="absolute inset-0 h-full w-full"
                />
              ) : (
                <>
                  <Image
                    src={story.image}
                    alt={story.imageAlt}
                    fill
                    sizes="(min-width: 1024px) 520px, 100vw"
                    className="object-cover"
                  />
                  {story.videoId ? (
                    <button
                      type="button"
                      onClick={() => setPlaying(true)}
                      aria-label={`Play the video testimonial from ${story.name}`}
                      className="absolute top-1/2 left-[48.5%] flex size-[66px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/45 shadow-[0_10px_30px_rgba(0,0,0,0.35)] ring-1 ring-white/70 backdrop-blur-[2px] transition-transform hover:scale-105 hover:bg-white/60"
                    >
                      <Play aria-hidden="true" className="ml-1 size-7 fill-white text-white drop-shadow-[0_2px_6px_rgba(0,0,0,0.45)]" />
                    </button>
                  ) : (
                    <a
                      href={siteContact.youtube}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Watch the video testimonial from ${story.name} on YouTube`}
                      className="absolute top-1/2 left-[48.5%] flex size-[66px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/45 shadow-[0_10px_30px_rgba(0,0,0,0.35)] ring-1 ring-white/70 backdrop-blur-[2px] transition-transform hover:scale-105 hover:bg-white/60"
                    >
                      <Play aria-hidden="true" className="ml-1 size-7 fill-white text-white drop-shadow-[0_2px_6px_rgba(0,0,0,0.45)]" />
                    </a>
                  )}
                </>
              )}
            </div>
            <figcaption className="px-5 py-5 lg:px-6">
              <blockquote className="text-[13.5px] leading-[1.65] text-white/90">
                &ldquo;{story.quote}&rdquo;
              </blockquote>
              <p className="mt-3 text-[13.5px] font-semibold text-white">— {story.name}</p>
              <MetaLine meta={story.meta} className="text-[12.5px] text-white/80" />
            </figcaption>
          </figure>

          <div className="mt-4 flex justify-center gap-3" role="tablist" aria-label="Testimonials">
            {stories.map((item, index) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active === index}
                aria-label={`Show story from ${item.name}`}
                onClick={() => select(index)}
                className={cn(
                  'size-2 rounded-full transition-colors',
                  active === index ? 'bg-white' : 'bg-white/35 hover:bg-white/60',
                )}
              />
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-3">
          {others.map(({ item, index }) => (
            <button
              key={item.id}
              type="button"
              onClick={() => select(index)}
              className="flex items-center gap-3.5 rounded-lg border border-white/10 bg-white/[0.02] p-2 text-left transition-colors hover:border-white/25 hover:bg-white/[0.06]"
            >
              <span className="relative block size-[68px] shrink-0 overflow-hidden rounded-md">
                <Image
                  src={item.image}
                  alt=""
                  fill
                  sizes="68px"
                  className="object-cover"
                />
              </span>
              <span className="min-w-0">
                <span className="block truncate text-[14px] font-semibold text-white">
                  {item.name}
                </span>
                <MetaLine meta={item.meta} className="mt-0.5 block text-[11.5px] text-white/70" />
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
