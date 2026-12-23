import Image from 'next/image'
import { ArrowRight, ClipboardCheck, Handshake, ShieldCheck, Trophy } from 'lucide-react'

import { siteContact } from '@/data/site'
import { pillars, teamPhoto } from '@/data/values'

const pillarIcons = {
  shield: ShieldCheck,
  clipboard: ClipboardCheck,
  handshake: Handshake,
  trophy: Trophy,
} as const

export function ValuesSection() {
  return (
    <section aria-labelledby="values-heading" className="bg-white pt-12 lg:pt-16">
      <div className="container-page">
        <div className="grid gap-7 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <h2
              id="values-heading"
              className="text-[30px] leading-tight font-semibold tracking-tight text-ink lg:text-[35px]"
            >
              What We Stand For
            </h2>
            <span aria-hidden="true" className="mt-3 block h-[2px] w-8 bg-ink" />
            <p className="mt-4 max-w-[330px] text-[15px] leading-relaxed text-ink-soft">
              Guiding every interaction, every relationship, every outcome.
            </p>
          </div>
          <div className="lg:col-span-7">
            <div className="relative aspect-[428/279] w-full overflow-hidden">
              <Image
                src={teamPhoto.image}
                alt={teamPhoto.imageAlt}
                fill
                sizes="(min-width: 1024px) 760px, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>

        <div className="relative z-10 mt-6 rounded-xl border border-black/5 bg-white shadow-[0_24px_60px_rgba(15,23,28,0.14)] lg:mt-[-10px] lg:w-[calc(100%-28px)]">
          <ul className="grid divide-y divide-line sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-y-0">
            {pillars.map((pillar) => {
              const Icon = pillarIcons[pillar.icon]
              return (
                <li key={pillar.title} className="flex flex-col items-center px-6 py-8 text-center">
                  <Icon aria-hidden="true" className="size-9 text-ink" strokeWidth={1.8} />
                  <h3 className="mt-4 text-[12.5px] font-semibold tracking-[0.04em] text-ink uppercase">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 max-w-[210px] text-[12.5px] leading-relaxed text-ink-soft">
                    {pillar.description}
                  </p>
                  <span aria-hidden="true" className="mt-5 block h-[3px] w-7 bg-ink/50" />
                </li>
              )
            })}
          </ul>
        </div>
      </div>

      <div className="mt-10 overflow-hidden bg-stone lg:mt-12">
        <div className="container-page relative flex flex-col gap-6 py-12 lg:min-h-[440px] lg:flex-row lg:items-center lg:py-16">
          <div className="relative z-10 max-w-[760px]">
            <h2 className="text-[34px] leading-[1.14] font-semibold tracking-tight text-ink sm:text-[42px] lg:text-[46px] xl:text-[58px]">
              Your Dream Home Is Just
              <br className="hidden sm:block" /> One Connection Away
            </h2>
            <p className="mt-5 max-w-[640px] text-[15.5px] leading-relaxed text-ink-soft lg:mt-7 lg:text-[17px]">
              A personalized experience, expert guidance, and the right opportunities, all
              connected to help you invest with confidence.
            </p>
            <a
              href={`${siteContact.emailHref}?subject=${encodeURIComponent('Connect with InvestoXpert')}`}
              className="mt-7 inline-flex h-12 items-center gap-3 rounded-lg bg-brand px-6 text-[15px] font-medium text-white shadow-[0_14px_28px_rgba(229,25,74,0.3)] transition-colors hover:bg-brand-deep lg:mt-10 lg:h-14 lg:px-7 lg:text-[16px]"
            >
              Connect With Us Now
              <ArrowRight aria-hidden="true" className="size-4" />
            </a>
          </div>

          <div className="relative -mx-5 sm:mx-0 lg:absolute lg:right-[-60px] lg:bottom-0 lg:w-[420px] xl:right-[-100px] xl:w-[450px]">
            <Image
              src="/images/connect/family.jpg"
              alt="A family sitting together and pointing ahead while planning their dream home"
              width={488}
              height={375}
              sizes="(min-width: 1024px) 480px, 100vw"
              className="h-auto w-full lg:ml-auto"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
