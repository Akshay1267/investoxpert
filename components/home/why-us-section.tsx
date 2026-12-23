import { ArrowRight, HeartHandshake, IndianRupee, ShieldCheck, TrendingUp } from 'lucide-react'

import { whyUsPoints } from '@/data/why-us'
import { siteLinks } from '@/data/site'
import { cn } from '@/lib/utils'

const icons = {
  shield: ShieldCheck,
  rupee: IndianRupee,
  trend: TrendingUp,
  heart: HeartHandshake,
} as const

const toneClasses = {
  rose: 'bg-[#fde7ee] text-[#e5194a]',
  green: 'bg-[#e2f8ea] text-[#1f9d55]',
  blue: 'bg-[#e4f4fd] text-[#1e8ad6]',
  amber: 'bg-[#fdf1df] text-[#d9952b]',
} as const

export function WhyUsSection() {
  return (
    <section aria-labelledby="why-us-heading" className="bg-surface py-12 lg:py-20">
      <div className="container-page grid gap-8 lg:grid-cols-[340px_minmax(0,1fr)] lg:gap-10">
        <div>
          <p className="eyebrow text-[12px]">WHY INVESTXPERT</p>
          <h2
            id="why-us-heading"
            className="mt-2 max-w-[280px] text-[23px] leading-tight font-semibold tracking-tight text-ink lg:text-[26px]"
          >
            Why Thousands Trust InvestoXpert
          </h2>
          <p className="mt-3 max-w-[320px] text-[13.5px] leading-relaxed text-ink-soft">
            Backed by market expertise, trusted partnerships, and a client-first approach, we help
            investors make informed real estate decisions with confidence.
          </p>
          <a
            href={siteLinks.about}
            target="_blank"
            rel="noreferrer"
            className="mt-4 inline-flex items-center gap-2 text-[13px] font-semibold text-ink transition-colors hover:text-brand"
          >
            Know more about us
            <ArrowRight aria-hidden="true" className="size-4 text-brand" />
          </a>
        </div>

        <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4 xl:gap-3.5">
          {whyUsPoints.map((point) => {
            const Icon = icons[point.icon]
            return (
              <li
                key={point.title}
                className="rounded-xl border border-black/5 bg-white p-4 shadow-[0_14px_30px_rgba(15,23,28,0.08)] lg:p-5"
              >
                <span
                  className={cn(
                    'flex size-9 items-center justify-center rounded-full',
                    toneClasses[point.tone],
                  )}
                >
                  <Icon aria-hidden="true" className="size-[18px]" />
                </span>
                <h3 className="mt-3.5 text-[13px] font-semibold text-ink lg:text-[13.5px]">{point.title}</h3>
                <p className="mt-1.5 text-[11.5px] leading-[1.6] text-ink-soft">
                  {point.description}
                </p>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
