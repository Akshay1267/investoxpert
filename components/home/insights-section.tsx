'use client'

import Image from 'next/image'
import { useState } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'

import { insights } from '@/data/insights'
import { siteLinks } from '@/data/site'
import type { Insight } from '@/types'

export function SourceMark({ source }: { source: Insight['source'] }) {
  if (source === 'UNI') {
    return (
      <span className="text-[14px] leading-none font-extrabold tracking-tight text-[#d9a400]">
        UNI
      </span>
    )
  }
  if (source === 'Outlook') {
    return (
      <span className="text-[14px] leading-none font-extrabold text-brand italic">Outlook</span>
    )
  }
  if (source === 'ZEE NEWS') {
    return (
      <span className="text-[11px] leading-none font-extrabold tracking-tight text-brand">
        ZEE NEWS
      </span>
    )
  }
  return (
    <span className="text-[12px] leading-none font-extrabold tracking-tight">
      <span className="text-ink">TIMES</span>
      <span className="text-brand">PROPERTY</span>
      <span className="text-red-600">!</span>
    </span>
  )
}

export function InsightsSection() {
  const [offset, setOffset] = useState(0)
  const total = insights.length
  const ordered = insights.map((_, index) => insights[(index + offset) % total])

  function shift(direction: 1 | -1) {
    setOffset((current) => (current + direction + total) % total)
  }

  return (
    <section aria-labelledby="insights-heading" className="py-10 lg:pt-14 lg:pb-10">
      <div className="container-page">
        <p className="eyebrow">MARKET INTELLIGENCE</p>
        <h2
          id="insights-heading"
          className="mt-2 text-[21px] font-semibold tracking-tight text-ink lg:text-[23px]"
        >
          Insights That Move Markets
        </h2>
        <p className="mt-2 max-w-[470px] text-[14px] leading-relaxed text-ink-soft lg:text-[15px]">
          Stay ahead with expert perspectives, industry developments, and market analysis shaping
          the future of real estate.
        </p>

        <div className="relative mt-6 lg:mt-8">
          <button
            type="button"
            aria-label="Show previous insights"
            onClick={() => shift(-1)}
            className="absolute top-1/2 -left-5 z-10 hidden size-11 -translate-y-1/2 items-center justify-center rounded-full bg-brand text-white shadow-[0_10px_22px_rgba(229,25,74,0.35)] transition-colors hover:bg-brand-deep lg:flex xl:-left-7"
          >
            <ArrowLeft aria-hidden="true" className="size-5" />
          </button>

          <div className="grid gap-5 md:grid-cols-2">
            {ordered.map((insight) => (
              <article
                key={insight.id}
                className="flex flex-col gap-4 rounded-xl border border-black/5 bg-white p-3.5 shadow-[0_12px_30px_rgba(15,23,28,0.12)] sm:flex-row"
              >
                <div className="relative h-[150px] w-full shrink-0 overflow-hidden rounded-lg sm:h-[122px] sm:w-[172px]">
                  <Image
                    src={insight.image}
                    alt={insight.imageAlt}
                    fill
                    sizes="(min-width: 640px) 172px, 100vw"
                    className="object-cover"
                  />
                </div>
                <div className="flex min-w-0 flex-1 flex-col">
                  <span className="self-start rounded-md bg-brand px-3 py-1 text-[11px] font-medium text-white">
                    Market Insights
                  </span>
                  <h3 className="mt-3 text-[16px] leading-snug font-semibold text-ink lg:text-[17px]">
                    {insight.title}
                  </h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-ink-soft">
                    {insight.description}
                  </p>
                  <div className="mt-auto flex items-center justify-between gap-3 pt-4">
                    <a
                      href={siteLinks.blog}
                      target="_blank"
                      rel="noreferrer"
                      className="text-[12.5px] text-ink-soft underline-offset-4 transition-colors hover:text-brand hover:underline"
                    >
                      Read more...
                    </a>
                    <SourceMark source={insight.source} />
                  </div>
                </div>
              </article>
            ))}
          </div>

          <button
            type="button"
            aria-label="Show next insights"
            onClick={() => shift(1)}
            className="absolute top-1/2 -right-5 z-10 hidden size-11 -translate-y-1/2 items-center justify-center rounded-full bg-brand text-white shadow-[0_10px_22px_rgba(229,25,74,0.35)] transition-colors hover:bg-brand-deep lg:flex xl:-right-7"
          >
            <ArrowRight aria-hidden="true" className="size-5" />
          </button>

          <div className="mt-5 flex justify-center gap-3 lg:hidden">
            <button
              type="button"
              aria-label="Show previous insights"
              onClick={() => shift(-1)}
              className="flex size-10 items-center justify-center rounded-full bg-brand text-white"
            >
              <ArrowLeft aria-hidden="true" className="size-4" />
            </button>
            <button
              type="button"
              aria-label="Show next insights"
              onClick={() => shift(1)}
              className="flex size-10 items-center justify-center rounded-full bg-brand text-white"
            >
              <ArrowRight aria-hidden="true" className="size-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
