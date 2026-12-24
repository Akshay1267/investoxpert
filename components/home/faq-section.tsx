'use client'

import Image from 'next/image'
import { useState } from 'react'
import { ArrowRight, Calendar, Minus, Phone, Plus } from 'lucide-react'

import { faqs } from '@/data/faqs'
import { siteContact } from '@/data/site'

export function FaqSection() {
  const [open, setOpen] = useState<number[]>([])
  const allOpen = open.length === faqs.length

  function toggle(index: number) {
    setOpen((current) =>
      current.includes(index) ? current.filter((item) => item !== index) : [...current, index],
    )
  }

  function toggleAll() {
    setOpen(allOpen ? [] : faqs.map((_, index) => index))
  }

  return (
    <section id="contact" aria-labelledby="faq-heading" className="relative scroll-mt-4 bg-white">
      <div className="relative h-[230px] w-full lg:hidden">
        <Image
          src="/images/faq/meeting.jpg"
          alt="Homebuyers in a consultation with an InvestoXpert advisor"
          fill
          sizes="100vw"
          className="object-cover"
        />
      </div>

      <div className="absolute top-0 right-0 hidden h-[496px] w-[44.5%] lg:block">
        <Image
          src="/images/faq/meeting.jpg"
          alt="Homebuyers in a consultation with an InvestoXpert advisor"
          fill
          sizes="45vw"
          className="object-cover"
        />
      </div>

      <div className="container-page relative pt-10 lg:pt-16">
        <div className="lg:max-w-[620px]">
          <p className="flex items-center gap-3 text-[12px] font-semibold tracking-[0.07em] text-brand uppercase lg:text-[13px]">
            <span aria-hidden="true" className="h-px w-6 bg-brand" />
            FREQUENTLY ASKED QUESTIONS
          </p>
          <h2
            id="faq-heading"
            className="mt-4 text-[34px] leading-[1.14] font-semibold tracking-tight text-ink lg:mt-5 lg:text-[46px]"
          >
            Every Great Investment
            <br />
            Starts With <span className="text-brand">A Conversation</span>
          </h2>
          <p className="mt-5 max-w-[560px] text-[15px] leading-relaxed text-ink-soft lg:text-[16px]">
            Whether you&apos;re buying your first home or expanding your portfolio, connect with
            our advisors to discover opportunities aligned with your goals.
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row lg:mt-9">
            <a
              href={`${siteContact.emailHref}?subject=${encodeURIComponent('Schedule a free consultation')}`}
              className="inline-flex h-12 items-center justify-center gap-3 rounded-md bg-brand px-6 text-[11.5px] font-semibold tracking-[0.04em] text-white uppercase shadow-[0_12px_26px_rgba(229,25,74,0.3)] transition-colors hover:bg-brand-deep lg:h-[52px] lg:text-[12px]"
            >
              <Calendar aria-hidden="true" className="size-4" />
              SCHEDULE A FREE CONSULTATION
              <ArrowRight aria-hidden="true" className="size-4" />
            </a>
            <a
              href={siteContact.phoneHref}
              className="inline-flex h-12 items-center justify-center gap-3 rounded-md bg-[#808080] px-6 text-[11.5px] font-semibold tracking-[0.04em] text-white uppercase transition-colors hover:bg-[#6c6c6c] lg:h-[52px] lg:text-[12px]"
            >
              <Phone aria-hidden="true" className="size-4 fill-white" />
              TALK TO AN INVESTMENT ADVISOR
            </a>
          </div>
        </div>

        <div className="relative z-10 mt-10 mb-10 bg-faq px-6 py-9 lg:-mx-12 lg:mt-[68px] lg:mb-14 lg:w-[calc(100%+96px)] lg:px-16 lg:py-12">
          <div className="grid items-center gap-8 lg:grid-cols-[330px_minmax(0,1fr)] lg:gap-12">
            <div className="flex items-center gap-4 sm:gap-6 lg:flex-col lg:items-start xl:flex-row xl:items-center">
              <span className="flex size-[76px] shrink-0 items-center justify-center rounded-full border-2 border-brand bg-[#fbe3e9] text-[40px] leading-none font-semibold text-brand lg:size-[92px] lg:text-[46px]">
                ?
              </span>
              <div>
                <h3 className="text-[18px] font-semibold text-ink sm:text-[20px] lg:text-[21px] lg:whitespace-nowrap">
                  Still have questions?
                </h3>
                <p className="mt-2 max-w-[230px] text-[12.5px] leading-relaxed text-ink-soft">
                  Explore Answers To Some Of The Most Common Queries From Investors Like You.
                </p>
                <button
                  type="button"
                  onClick={toggleAll}
                  className="mt-3 inline-flex items-center gap-2 text-[11.5px] font-semibold tracking-[0.04em] text-brand uppercase transition-colors hover:text-brand-deep"
                >
                  {allOpen ? 'SHOW FEWER FAQs' : 'VIEW ALL FAQs'}
                  <ArrowRight aria-hidden="true" className="size-3.5" />
                </button>
              </div>
            </div>

            <ul className="divide-y divide-line border-t border-line lg:border-t-0">
              {faqs.map((faq, index) => {
                const isOpen = open.includes(index)
                const panelId = `faq-panel-${index}`
                return (
                  <li key={faq.question} className="border-line">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggle(index)}
                      className="flex w-full items-center justify-between gap-4 py-3.5 text-left text-[15px] text-ink transition-colors hover:text-brand lg:py-3.5 lg:text-[16px]"
                    >
                      {faq.question}
                      {isOpen ? (
                        <Minus aria-hidden="true" className="size-4 shrink-0 text-brand" />
                      ) : (
                        <Plus aria-hidden="true" className="size-4 shrink-0 text-brand" />
                      )}
                    </button>
                    {isOpen && (
                      <p
                        id={panelId}
                        className="max-w-[640px] pb-4 text-[13.5px] leading-relaxed text-ink-soft"
                      >
                        {faq.answer}
                      </p>
                    )}
                  </li>
                )
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
