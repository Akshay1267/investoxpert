import Image from 'next/image'
import {
  BadgeIndianRupee,
  Building2,
  Handshake,
  Headphones,
  House,
  UserRound,
} from 'lucide-react'

import { journeySteps } from '@/data/journey'
import { cn } from '@/lib/utils'

const stepIcons = {
  'search-home': House,
  expert: UserRound,
  'building-pin': Building2,
  loan: BadgeIndianRupee,
  handshake: Handshake,
  headset: Headphones,
} as const

export function JourneySection() {
  return (
    <section aria-labelledby="journey-heading" className="py-12 lg:py-16">
      <div className="container-page">
        <div className="relative overflow-hidden bg-abyss text-white">
          <div className="absolute inset-y-0 right-0 hidden w-[50%] lg:block">
            <Image
              src="/images/journey/banner.jpg"
              alt="An InvestoXpert advisor discussing a residential project model with a couple"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-abyss via-abyss/30 to-transparent" />
          </div>

          <div className="relative px-6 pt-10 pb-9 sm:px-10 lg:w-[54%] lg:px-14 lg:pt-[74px] lg:pb-[70px]">
            <p className="inline-block border-b border-brand pb-1.5 text-[14px] font-medium tracking-[0.04em] text-brand uppercase lg:text-[16px]">
              OUR INVESTMENT JOURNEY
            </p>
            <h2
              id="journey-heading"
              className="mt-5 text-[32px] leading-[1.18] font-semibold tracking-tight lg:mt-6 lg:text-[42px]"
            >
              Buy Your Dream Home
              <br />
              with Confidence
            </h2>
            <p className="mt-4 max-w-[360px] text-[13.5px] leading-relaxed text-white/85 lg:mt-6 lg:text-[14px]">
              Finding the right home doesn&apos;t have to be complicated. Our team guides you from
              property search to home ownership.
            </p>
          </div>

          <div className="relative h-[210px] w-full lg:hidden">
            <Image
              src="/images/journey/banner.jpg"
              alt="An InvestoXpert advisor discussing a residential project model with a couple"
              fill
              sizes="100vw"
              className="object-cover"
            />
          </div>
        </div>

        <div className="mx-auto mt-10 max-w-[500px] text-center lg:mt-12">
          <p className="text-[13.5px] font-semibold tracking-[0.05em] text-ink uppercase lg:text-[14px]">
            OUR COMMITMENT. YOUR GROWTH.
          </p>
          <span aria-hidden="true" className="mx-auto mt-2.5 block h-[3px] w-24 rounded-full bg-brand" />
          <p className="mx-auto mt-3 max-w-[440px] text-[12.5px] leading-relaxed text-ink-soft lg:text-[13.5px]">
            Our experts guide you through every stage with clear advice, honest support, and
            complete transparency.
          </p>
        </div>

        <div className="relative mt-8 lg:mt-12">
          <span
            aria-hidden="true"
            className="absolute top-6 bottom-6 left-1/2 hidden w-px -translate-x-1/2 bg-ink/80 lg:block"
          />
          <ol className="space-y-10 lg:space-y-0">
            {journeySteps.map((step) => {
              const imageOnLeft = step.textSide === 'right'
              const Icon = stepIcons[step.icon]
              return (
                <li
                  key={step.number}
                  className="relative lg:grid lg:grid-cols-2 lg:items-center lg:gap-14 lg:py-7"
                >
                  <span
                    aria-hidden="true"
                    className="absolute top-1/2 left-1/2 hidden size-[7px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-ink lg:block"
                  />

                  <div
                    className={cn(
                      'lg:row-start-1',
                      imageOnLeft ? 'lg:col-start-1' : 'lg:col-start-2',
                    )}
                  >
                    <div className="relative aspect-[312/153] w-full overflow-hidden rounded-lg">
                      <Image
                        src={step.image}
                        alt={step.imageAlt}
                        fill
                        sizes="(min-width: 1024px) 470px, 100vw"
                        className="object-cover"
                      />
                    </div>
                  </div>

                  <div
                    className={cn(
                      'mt-6 lg:row-start-1 lg:mt-0',
                      imageOnLeft ? 'lg:col-start-2' : 'lg:col-start-1',
                    )}
                  >
                    <div
                      className={cn(
                        'flex items-start gap-5 lg:gap-8',
                        imageOnLeft ? 'lg:flex-row' : 'lg:flex-row-reverse',
                      )}
                    >
                      <div className="min-w-0 pt-1">
                        <div className="flex items-baseline gap-3">
                          <span className="text-[24px] leading-none font-normal text-ink lg:text-[26px]">
                            {step.number}
                          </span>
                          <h3 className="text-[19px] leading-tight font-medium text-ink lg:text-[22px]">
                            {step.title}
                          </h3>
                        </div>
                        <span
                          aria-hidden="true"
                          className="mt-2.5 ml-[44px] block h-[2px] w-5 bg-ink/70"
                        />
                        <p className="mt-2 ml-[44px] text-[12.5px] font-semibold text-ink lg:text-[13px]">
                          {step.subtitle}
                        </p>
                        <p className="mt-1.5 ml-[44px] max-w-[300px] text-[12.5px] leading-relaxed text-ink-soft">
                          {step.description}
                        </p>
                      </div>
                      <span className="flex size-14 shrink-0 items-center justify-center rounded-full bg-[#f8d3dc] text-brand lg:size-[68px]">
                        <Icon aria-hidden="true" className="size-6 lg:size-7" strokeWidth={1.9} />
                      </span>
                    </div>
                  </div>
                </li>
              )
            })}
          </ol>
        </div>
      </div>
    </section>
  )
}
