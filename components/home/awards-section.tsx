import Image from 'next/image'

import { awards } from '@/data/awards'
import { siteLinks } from '@/data/site'
import { cn } from '@/lib/utils'

export function AwardsSection() {
  return (
    <section aria-labelledby="awards-heading" className="bg-mist py-12 lg:py-16">
      <div className="container-page">
        <p className="eyebrow">AWARD &amp; RECOGNITION</p>
        <h2
          id="awards-heading"
          className="mt-2 text-[23px] font-semibold tracking-tight text-ink lg:text-[27px]"
        >
          A Decade of Trust. A Legacy of Excellence.
        </h2>
        <p className="mt-2 max-w-[470px] text-[14px] leading-relaxed text-ink-soft lg:text-[15px]">
          Our achievements are a reflection of the trust of our clients, the strength of our
          partnerships, and our commitment to raising industry standards.
        </p>

        <div className="mt-6 grid gap-5 md:grid-cols-2 lg:mt-8">
          {awards.map((award) => (
            <article
              key={award.id}
              className="flex flex-col gap-4 rounded-xl border border-black/5 bg-white p-3.5 shadow-[0_12px_30px_rgba(15,23,28,0.12)] sm:flex-row"
            >
              <div className="relative h-[150px] w-full shrink-0 overflow-hidden rounded-lg sm:h-[125px] sm:w-[172px]">
                <Image
                  src={award.image}
                  alt={award.imageAlt}
                  fill
                  sizes="(min-width: 640px) 172px, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="flex min-w-0 flex-1 flex-col">
                <span
                  className={cn(
                    'self-start rounded-md px-4 py-1 text-[11px] font-medium text-white',
                    award.badge === 'Award' ? 'bg-brand' : 'bg-brand',
                  )}
                >
                  {award.badge}
                </span>
                <h3 className="mt-3 text-[16px] leading-snug font-semibold text-ink lg:text-[17px]">
                  {award.title}
                </h3>
                <p className="mt-2 text-[13px] leading-relaxed text-ink-soft">
                  {award.description}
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
                  <span className="text-[12px] leading-none font-semibold text-ink">
                    {award.source}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>

        <a
          href={siteLinks.blog}
          target="_blank"
          rel="noreferrer"
          className="mt-6 flex h-12 w-full items-center justify-center rounded-lg bg-brand text-[14px] font-medium text-white shadow-[0_12px_26px_rgba(229,25,74,0.3)] transition-colors hover:bg-brand-deep lg:mt-8"
        >
          Click heer To View All
        </a>
      </div>
    </section>
  )
}
