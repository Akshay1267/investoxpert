import Image from 'next/image'

import { siteContact } from '@/data/site'

export function ConsultationCta() {
  return (
    <section
      aria-labelledby="consultation-heading"
      className="relative isolate overflow-hidden bg-[#1b140d] text-white"
    >
      <Image
        src="/images/backgrounds/contact-us.webp"
        alt=""
        fill
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-[#140d07]/60" />
      <div className="container-page relative py-14 lg:py-24">
        <div className="lg:pl-24">
          <p className="text-[19px] font-medium tracking-[0.02em] uppercase lg:text-[22px]">
            YOUR JOURNEY START HERE
          </p>
          <h2
            id="consultation-heading"
            className="mt-2 text-[30px] font-semibold tracking-tight sm:text-[34px] lg:mt-3 lg:text-[40px]"
          >
            Schedule a Free Consultation
          </h2>
          <p className="mt-3 max-w-[530px] text-[13.5px] leading-relaxed text-white/85 lg:mt-4 lg:text-[14px]">
            A home is more than just a place, it&apos;s where your story begins. We&apos;re here
            to listen, guide, and make your dream home a reality, step by step.
          </p>
          <a
            href={`${siteContact.emailHref}?subject=${encodeURIComponent('Schedule a free consultation')}`}
            className="mt-6 inline-flex h-9 items-center rounded-md bg-brand px-5 text-[12.5px] font-medium text-white transition-colors hover:bg-brand-deep"
          >
            Contact Us
          </a>
        </div>
      </div>
    </section>
  )
}
