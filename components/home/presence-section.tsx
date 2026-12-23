import Image from 'next/image'
import { Building2, Clock, Handshake, Mail, MapPin, Phone, Users } from 'lucide-react'

import { offices } from '@/data/offices'
import { presenceStats } from '@/data/presence-stats'
import { siteContact } from '@/data/site'

const statIcons = {
  building: Building2,
  users: Users,
  handshake: Handshake,
  pin: MapPin,
} as const

export function PresenceSection() {
  return (
    <section aria-labelledby="presence-heading" className="py-12 lg:py-16">
      <div className="container-page">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <p className="eyebrow">OUR PRESENCE</p>
            <h2
              id="presence-heading"
              className="mt-2 text-[24px] font-semibold tracking-tight text-ink lg:text-[26px]"
            >
              Across Cities. United by Expertise.
            </h2>
          </div>
          <p className="max-w-[470px] text-[13.5px] leading-relaxed text-ink-soft lg:text-[14.5px]">
            Our growing presence across India allows us to deliver local market insights and
            personalized support wherever your real estate journey takes you.
          </p>
        </div>

        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:mt-8 lg:grid-cols-4 lg:gap-5">
          {offices.map((office) => (
            <article
              key={office.id}
              className="flex flex-col overflow-hidden rounded-2xl border border-black/5 bg-white shadow-[0_14px_34px_rgba(15,23,28,0.11)]"
            >
              <div className="relative h-[120px] w-full">
                <Image
                  src={office.image}
                  alt={office.imageAlt}
                  fill
                  sizes="(min-width: 1024px) 270px, (min-width: 640px) 50vw, 100vw"
                  className="object-cover"
                />
                <span className="absolute top-3 left-3 rounded-md bg-brand px-3 py-1 text-[11px] font-medium text-white shadow-sm">
                  {office.label}
                </span>
              </div>

              <div className="flex flex-1 flex-col px-4 pt-4 pb-4">
                <h3 className="text-[18px] leading-snug font-medium text-ink lg:text-[19px]">
                  {office.city}
                </h3>

                <ul className="mt-3 space-y-2 text-[11.5px] leading-[1.55] text-ink-soft">
                  <li className="flex gap-2">
                    <MapPin aria-hidden="true" className="mt-0.5 size-3.5 shrink-0 text-ink" />
                    <span>{office.address}</span>
                  </li>
                  <li className="flex gap-2">
                    <Clock aria-hidden="true" className="mt-0.5 size-3.5 shrink-0 text-ink" />
                    <span>{siteContact.hours}</span>
                  </li>
                  <li className="flex gap-2">
                    <Phone aria-hidden="true" className="mt-0.5 size-3.5 shrink-0 text-ink" />
                    <a href={siteContact.phoneHref} className="hover:text-brand">
                      {siteContact.phoneIntl}
                    </a>
                  </li>
                  <li className="flex gap-2">
                    <Mail aria-hidden="true" className="mt-0.5 size-3.5 shrink-0 text-ink" />
                    <a href={siteContact.emailHref} className="hover:text-brand">
                      {siteContact.emailDisplay}
                    </a>
                  </li>
                </ul>

                <div className="mt-auto flex items-center gap-1.5 pt-4">
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${office.city} ${office.address}`)}`}
                    target="_blank"
                    rel="noreferrer"
                    className="flex h-9 min-w-0 flex-1 items-center justify-center gap-1 rounded-md border border-line bg-white px-1.5 text-[11px] font-medium whitespace-nowrap text-ink transition-colors hover:border-ink"
                  >
                    View On Maps
                    <MapPin aria-hidden="true" className="size-3 shrink-0" />
                  </a>
                  <a
                    href={`${siteContact.emailHref}?subject=${encodeURIComponent(`Book an appointment — ${office.city}`)}`}
                    className="flex h-9 min-w-0 flex-1 items-center justify-center rounded-md bg-brand px-1.5 text-[11px] font-medium whitespace-nowrap text-white transition-colors hover:bg-brand-deep"
                  >
                    Book Appointment
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="plum-band mt-8 grid gap-6 rounded-2xl px-6 py-7 text-white sm:grid-cols-2 lg:grid-cols-4 lg:gap-0 lg:px-0 lg:py-0">
          {presenceStats.map((stat, index) => {
            const Icon = statIcons[stat.icon]
            return (
              <div
                key={stat.label}
                className={
                  index === 0
                    ? 'flex items-center gap-4 lg:px-7 lg:py-9'
                    : 'flex items-center gap-4 lg:border-l lg:border-white/20 lg:px-7 lg:py-9'
                }
              >
                <Icon aria-hidden="true" className="size-9 shrink-0 lg:size-11" strokeWidth={1.5} />
                <div>
                  {stat.value && (
                    <p className="text-[30px] leading-none font-light lg:text-[34px]">
                      {stat.value}
                    </p>
                  )}
                  <p className="mt-1.5 text-[13.5px] font-medium lg:text-[14px]">{stat.label}</p>
                  <p className="mt-1 text-[11.5px] leading-snug text-white/75">
                    {stat.description}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
