'use client'

import Image from 'next/image'
import { useState } from 'react'
import { ArrowRight, Users } from 'lucide-react'

import { events } from '@/data/events'
import { siteLinks } from '@/data/site'
import { cn } from '@/lib/utils'

export function EventsSection() {
  const [offset, setOffset] = useState(0)
  const total = events.length
  const ordered = events.map((_, index) => events[(index + offset) % total])

  return (
    <section aria-labelledby="events-heading" className="py-14 lg:py-20">
      <div className="container-page flex flex-col gap-8 lg:flex-row lg:items-start lg:gap-12">
        <div className="max-w-[300px] shrink-0">
          <p className="eyebrow text-[12px]">PAST EVENTS</p>
          <h2
            id="events-heading"
            className="mt-2 text-[19px] leading-tight font-semibold tracking-tight text-ink lg:text-[20px]"
          >
            Meet, Learn &amp; Grow Together
          </h2>
          <p className="mt-3 text-[13px] leading-relaxed text-ink-soft">
            We bring homebuyers, investors, and experts together through events that help you
            learn, connect, and make better property decisions.
          </p>
          <a
            href={siteLinks.blog}
            target="_blank"
            rel="noreferrer"
            className="mt-5 inline-flex h-10 items-center gap-2 rounded-md bg-brand px-5 text-[13px] font-medium text-white shadow-[0_10px_22px_rgba(229,25,74,0.3)] transition-colors hover:bg-brand-deep"
          >
            View All Events
            <ArrowRight aria-hidden="true" className="size-4" />
          </a>
        </div>

        <div className="flex min-w-0 flex-1 items-center gap-3">
          <div className="grid min-w-0 flex-1 grid-cols-2 gap-2.5 sm:grid-cols-4 lg:grid-cols-[1.85fr_1fr_1fr_1fr]">
            {ordered.map((event, index) => (
              <article
                key={event.id}
                className={cn(
                  'relative overflow-hidden rounded-lg bg-night',
                  index === 0
                    ? 'col-span-2 aspect-[219/134] sm:col-span-4 sm:aspect-[219/104] lg:col-span-1 lg:aspect-[219/134]'
                    : 'aspect-[118/134]',
                )}
              >
                <Image
                  src={event.image}
                  alt={event.imageAlt}
                  fill
                  sizes="(min-width: 1024px) 240px, (min-width: 640px) 25vw, 50vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-3">
                  <h3 className="text-[12px] leading-tight font-semibold tracking-[0.02em] text-white uppercase lg:text-[12.5px]">
                    {event.title}
                  </h3>
                  <p className="mt-1 text-[11px] text-white/80">{event.city}</p>
                  <p className="mt-1.5 flex items-center gap-1.5 text-[10.5px] text-white/90">
                    <Users aria-hidden="true" className="size-3" />
                    {event.stat}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <button
            type="button"
            aria-label="Show next events"
            onClick={() => setOffset((current) => (current + 1) % total)}
            className="flex size-10 shrink-0 items-center justify-center rounded-full bg-brand text-white shadow-[0_10px_22px_rgba(229,25,74,0.35)] transition-colors hover:bg-brand-deep lg:size-11"
          >
            <ArrowRight aria-hidden="true" className="size-4 lg:size-5" />
          </button>
        </div>
      </div>
    </section>
  )
}
