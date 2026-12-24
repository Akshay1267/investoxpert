'use client'

import Image from 'next/image'
import { useMemo, useRef, useState, type FormEvent } from 'react'
import { ArrowRight, ChevronDown, Heart, Search, Sparkles } from 'lucide-react'

import { developers } from '@/data/developers'
import { markets } from '@/data/markets'
import {
  projectFilters,
  properties,
  propertyTypes,
  type ProjectFilter,
} from '@/data/properties'
import { siteContact } from '@/data/site'
import { cn } from '@/lib/utils'
import type { Developer, PropertyListing, PropertyPurpose, PropertyType } from '@/types'

type SearchQuery = {
  purpose: PropertyPurpose
  type: PropertyType
  location: string
  aurora: boolean
}

const defaultQuery: SearchQuery = {
  purpose: 'buy',
  type: 'residential',
  location: '',
  aurora: false,
}

const heroTabs: { value: PropertyPurpose | 'ai'; label: string }[] = [
  { value: 'buy', label: 'Buy' },
  { value: 'rent', label: 'Rent' },
  { value: 'ai', label: 'AI' },
]

function scrollToFeatured() {
  document.getElementById('featured-projects')?.scrollIntoView({
    behavior: 'smooth',
    block: 'start',
  })
}

function matchesQuery(property: PropertyListing, query: SearchQuery) {
  if (property.type !== query.type) return false
  const term = query.location.trim().toLowerCase()
  if (!term) return true
  return [property.name, property.location, property.city, property.developer].some(
    (value) => value.toLowerCase().includes(term),
  )
}

function applyFilter(list: PropertyListing[], filter: ProjectFilter) {
  switch (filter) {
    case 'Highest ROI':
      return [...list].sort((a, b) => Number.parseFloat(b.score) - Number.parseFloat(a.score))
    case 'Luxury':
      return list.filter((item) => item.tag === 'Luxury')
    case 'Ready to Move':
      return list.filter((item) => item.status === 'ready')
    case 'Under construction':
      return list.filter((item) => item.status === 'under-construction')
    default:
      return list
  }
}

function DeveloperLogo({ developer }: { developer: Developer }) {
  switch (developer.mark) {
    case 'olympia':
      return (
        <span className="flex items-center gap-1.5">
          <span className="flex size-7 items-center justify-center rounded-full border-2 border-[#b9922f] font-serif text-[11px] font-bold text-[#b9922f]">
            0
          </span>
          <span className="leading-none">
            <span className="block font-serif text-[18px] font-semibold tracking-tight text-[#2b2b2b]">
              {developer.name}
            </span>
            <span className="block text-[7px] tracking-[0.14em] text-ink-soft uppercase">
              {developer.tagline}
            </span>
          </span>
        </span>
      )
    case 'm3m':
      return (
        <span className="flex flex-col items-center leading-none">
          <span className="bg-gradient-to-r from-[#2d6bd8] to-[#36a36b] bg-clip-text text-[26px] font-extrabold tracking-tight text-transparent italic">
            {developer.name}
          </span>
          <span className="mt-0.5 text-[7px] font-medium text-ink-soft">{developer.tagline}</span>
        </span>
      )
    case 'dlf':
      return (
        <span className="flex items-center gap-0.5 text-[24px] font-extrabold tracking-tight text-ink italic">
          {developer.name}
          <span aria-hidden="true" className="text-[15px] not-italic">
            ▲
          </span>
        </span>
      )
    case 'sobha':
      return (
        <span className="flex flex-col items-center leading-none">
          <span className="font-serif text-[23px] tracking-[0.06em] text-ink">{developer.name}</span>
          <span className="mt-0.5 text-[7px] tracking-[0.3em] text-ink-soft">
            {developer.tagline}
          </span>
        </span>
      )
    case 'omaxe':
      return (
        <span className="flex flex-col leading-none">
          <span className="flex items-center gap-1">
            <span className="grid size-4 grid-cols-2 grid-rows-2 overflow-hidden rounded-[2px]">
              <span className="bg-[#e21f26]" />
              <span className="bg-[#1b4fa0]" />
              <span className="bg-[#1b4fa0]" />
              <span className="bg-[#e21f26]" />
            </span>
            <span className="text-[19px] font-extrabold tracking-tight text-[#1b4fa0]">
              {developer.name}
            </span>
          </span>
          <span className="mt-0.5 text-[6px] tracking-tight text-ink-soft">
            {developer.tagline}
          </span>
        </span>
      )
    case 'emaar':
      return (
        <span className="flex flex-col items-center leading-none">
          <span className="text-[20px] font-semibold tracking-[0.04em] text-ink">
            {developer.name}
          </span>
          <span className="mt-0.5 text-[7px] tracking-[0.3em] text-ink-soft">
            {developer.tagline}
          </span>
        </span>
      )
    default:
      return (
        <span className="text-[22px] font-bold tracking-[0.14em] text-ink">
          {developer.name}
        </span>
      )
  }
}

export function PropertyExplorer() {
  const [tab, setTab] = useState<PropertyPurpose | 'ai'>('buy')
  const [type, setType] = useState<PropertyType>('residential')
  const [typeOpen, setTypeOpen] = useState(false)
  const [location, setLocation] = useState('')
  const [query, setQuery] = useState<SearchQuery>(defaultQuery)
  const [filter, setFilter] = useState<ProjectFilter>('Newest')
  const locationRef = useRef<HTMLInputElement>(null)

  const activeType = propertyTypes.find((option) => option.value === type) ?? propertyTypes[0]

  const visibleProperties = useMemo(() => {
    const matched = properties.filter((property) => matchesQuery(property, query))
    return applyFilter(matched, filter)
  }, [query, filter])

  const hasActiveSearch =
    query.location.trim() !== '' ||
    query.type !== defaultQuery.type ||
    query.purpose !== defaultQuery.purpose ||
    filter !== 'Newest'

  function handleSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setQuery({
      purpose: tab === 'rent' ? 'rent' : 'buy',
      type,
      location,
      aurora: tab === 'ai',
    })
    scrollToFeatured()
  }

  function resetSearch() {
    setTab('buy')
    setType('residential')
    setLocation('')
    setQuery(defaultQuery)
    setFilter('Newest')
  }

  function exploreCity(city: string) {
    setLocation(city)
    setTab('buy')
    setType('residential')
    setQuery({ purpose: 'buy', type: 'residential', location: city, aurora: false })
    setFilter('Newest')
    scrollToFeatured()
  }

  return (
    <>
      {/* Hero */}
      <section id="top" className="relative isolate overflow-hidden bg-[#050505] text-white">
        <div className="absolute inset-0 lg:left-auto lg:w-[57%]">
          <Image
            src="/images/hero/family.jpg"
            alt="An Indian family of four smiling together on a sofa in their living room"
            fill
            priority
            sizes="(min-width: 1024px) 57vw, 100vw"
            className="object-cover object-[68%_top] lg:object-[62%_top]"
          />
        </div>
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,5,5,0.9)_0%,rgba(5,5,5,0.72)_48%,rgba(5,5,5,0.88)_100%)] lg:hidden" />
        <div className="absolute inset-0 hidden bg-[linear-gradient(90deg,#050505_0%,#050505_37%,rgba(5,5,5,0.94)_44%,rgba(5,5,5,0.55)_54%,rgba(5,5,5,0.08)_66%,rgba(5,5,5,0)_100%)] lg:block" />

        <div className="container-page relative flex min-h-[640px] flex-col pt-5 pb-14 lg:min-h-[980px] lg:pt-7 lg:pb-16">
          <header className="flex items-center justify-between">
            <a href="#top" aria-label="InvestoXpert home" className="inline-flex">
              <Image
                src="/images/logo.png"
                alt="InvestoXpert"
                width={1272}
                height={424}
                priority
                className="h-10 w-auto lg:h-[54px]"
              />
            </a>
            <a
              href={siteContact.emailHref}
              className="rounded-full bg-white px-5 py-2.5 text-sm font-medium text-ink shadow-lg transition-colors hover:bg-white/90 lg:px-9 lg:py-3.5 lg:text-[15px]"
            >
              Contact Us
            </a>
          </header>

          <div className="mt-12 max-w-[680px] lg:mt-[118px] lg:max-w-[760px]">
            <p className="text-[16px] font-medium tracking-[0.045em] text-white/95 sm:text-[18px] lg:text-[24px]">
              TRUSTED BY 10,000+ PROPERTY BUYERS
            </p>
            <h1 className="mt-2 text-[60px] leading-[1.02] font-bold tracking-tight sm:text-[76px] lg:mt-3 lg:text-[108px]">
              India’s
            </h1>
            <p className="mt-1.5 text-[20px] leading-tight font-semibold lg:mt-2 lg:text-[28px]">
              <span className="text-brand">#1</span> Real Estate Partner
            </p>
            <p className="mt-4 max-w-[530px] text-[15px] leading-[1.62] text-white/90 lg:mt-7 lg:text-[17px]">
              We don&apos;t just help you find a property. From identifying high-potential
              opportunities to supporting you beyond the purchase, InvestoXpert brings the
              expertise needed to help you invest with confidence all across India.
            </p>
          </div>

          <form onSubmit={handleSearch} className="mt-10 w-full lg:mt-auto lg:pt-14">
            <div role="tablist" aria-label="Property purpose" className="flex items-end gap-1.5">
              {heroTabs.map((item) => {
                const active = tab === item.value
                return (
                  <button
                    key={item.value}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setTab(item.value)}
                    className={cn(
                      'flex h-10 items-center gap-1.5 rounded-t-lg px-6 text-[15px] font-medium transition-colors lg:h-[46px] lg:px-8 lg:text-[17px]',
                      active
                        ? 'bg-[#808080]/95 text-white'
                        : 'bg-black/55 text-white/95 hover:bg-black/70',
                    )}
                  >
                    {item.label}
                    {item.value === 'ai' && <Sparkles aria-hidden="true" className="size-4" />}
                  </button>
                )
              })}
            </div>

            <div className="flex flex-col gap-5 rounded-b-xl rounded-tr-xl bg-white p-5 text-ink shadow-[0_24px_60px_rgba(0,0,0,0.35)] sm:p-6 lg:flex-row lg:items-center lg:gap-7 lg:px-8 lg:py-6">
              <div className="relative w-full shrink-0 lg:w-[230px]">
                <span id="hero-type-label" className="block text-[15px] text-ink-soft">
                  Type
                </span>
                <button
                  type="button"
                  aria-haspopup="listbox"
                  aria-expanded={typeOpen}
                  aria-labelledby="hero-type-label hero-type-value"
                  onClick={() => setTypeOpen((open) => !open)}
                  className="mt-1 flex w-full items-center justify-between gap-3 text-left text-[20px] font-medium text-ink"
                >
                  <span id="hero-type-value">{activeType.label}</span>
                  <ChevronDown
                    aria-hidden="true"
                    className={cn('size-5 transition-transform', typeOpen && 'rotate-180')}
                  />
                </button>
                {typeOpen && (
                  <>
                    <button
                      type="button"
                      aria-label="Close property type list"
                      className="fixed inset-0 z-10 cursor-default"
                      onClick={() => setTypeOpen(false)}
                    />
                    <ul
                      role="listbox"
                      aria-labelledby="hero-type-label"
                      className="absolute top-full left-0 z-20 mt-3 w-full overflow-hidden rounded-lg border border-line bg-white py-1 shadow-xl"
                    >
                      {propertyTypes.map((option) => (
                        <li key={option.value}>
                          <button
                            type="button"
                            role="option"
                            aria-selected={type === option.value}
                            onClick={() => {
                              setType(option.value)
                              setTypeOpen(false)
                            }}
                            className={cn(
                              'flex w-full items-center justify-between px-4 py-2.5 text-left text-[16px] hover:bg-surface',
                              type === option.value && 'font-semibold text-brand',
                            )}
                          >
                            {option.label}
                          </button>
                        </li>
                      ))}
                    </ul>
                  </>
                )}
              </div>

              <div className="hidden h-14 w-px shrink-0 bg-line lg:block" />

              <div className="min-w-0 flex-1">
                <label htmlFor="hero-location" className="block text-[15px] text-ink-soft">
                  Where
                </label>
                <div className="mt-1 flex items-center gap-2.5">
                  <Search aria-hidden="true" className="size-[18px] shrink-0 text-ink-soft" />
                  <input
                    ref={locationRef}
                    id="hero-location"
                    type="text"
                    value={location}
                    onChange={(event) => setLocation(event.target.value)}
                    maxLength={80}
                    placeholder={
                      tab === 'ai'
                        ? 'Ask AI: e.g. 3 BHK in Gurgaon under ₹ 3 Cr...'
                        : 'Search by location, project, builder, PIN code, or ask AI...'
                    }
                    className="w-full bg-transparent text-[16px] text-ink outline-none placeholder:text-ink-soft/80"
                  />
                  <Sparkles aria-hidden="true" className="size-4 shrink-0 text-ink-soft" />
                </div>
              </div>

              <button
                type="submit"
                className="h-12 shrink-0 rounded-lg bg-brand px-8 text-[16px] font-medium text-white shadow-[0_10px_24px_rgba(229,25,74,0.35)] transition-colors hover:bg-brand-deep lg:h-[54px] lg:px-10"
              >
                Browse Properties
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* Trusted developers */}
      <section aria-label="Our trusted developers" className="bg-deco">
        <div className="container-page flex flex-wrap items-center justify-center gap-x-7 gap-y-4 py-5 lg:flex-nowrap lg:gap-x-8 lg:py-6">
          <p className="text-center text-[11px] leading-[1.35] font-semibold tracking-[0.04em] text-ink uppercase lg:text-left lg:text-[12px]">
            Our trusted
            <br className="hidden lg:block" /> developers
          </p>
          <span aria-hidden="true" className="hidden h-10 w-px bg-ink/20 lg:block" />
          {developers.map((developer) => (
            <span key={developer.id} className="flex items-center">
              <DeveloperLogo developer={developer} />
            </span>
          ))}
          <a
            href="#featured-projects"
            className="rounded-md border border-ink px-4 py-1.5 text-[13px] font-semibold text-ink transition-colors hover:bg-ink hover:text-white"
          >
            &amp; 50+ More
          </a>
        </div>
      </section>

      {/* Featured projects */}
      <section id="featured-projects" aria-labelledby="featured-heading" className="scroll-mt-6 py-12 lg:pt-16 lg:pb-10">
        <div className="container-page">
          <div className="flex flex-col gap-5 xl:flex-row xl:items-start xl:justify-between xl:gap-6">
            <div>
              <p className="text-[15px] font-medium text-brand lg:text-[16px]">Feature Projects</p>
              <h2
                id="featured-heading"
                className="mt-1.5 flex items-center gap-2.5 text-[24px] font-semibold tracking-tight text-ink sm:text-[26px] lg:text-[27px] xl:whitespace-nowrap"
              >
                Featured Project in Gurgaon
                <Heart aria-hidden="true" className="size-5 shrink-0 fill-brand text-brand lg:size-6" />
              </h2>
              <p className="mt-1 text-[14px] text-ink-soft lg:text-[15px]">
                Curated opportunities matching your search.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 xl:flex-nowrap xl:justify-end xl:gap-2.5">
              {projectFilters.map((item) => {
                const active = filter === item
                return (
                  <button
                    key={item}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setFilter(item)}
                    className={cn(
                      'rounded-md border px-3 py-2 text-[12px] font-medium whitespace-nowrap transition-colors lg:px-3.5 lg:py-[7px] lg:text-[12px]',
                      active
                        ? 'border-brand bg-brand text-white'
                        : 'border-line bg-white text-ink hover:border-brand/40 hover:text-brand',
                    )}
                  >
                    {item}
                  </button>
                )
              })}
              <button
                type="button"
                onClick={resetSearch}
                className="ml-1 inline-flex items-center gap-1.5 text-[12.5px] font-medium whitespace-nowrap text-brand transition-colors hover:text-brand-deep lg:text-[12px]"
              >
                View All Projects
                <ArrowRight aria-hidden="true" className="size-4" />
              </button>
            </div>
          </div>

          {visibleProperties.length > 0 ? (
            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:mt-7 lg:grid-cols-4">
              {visibleProperties.map((property, index) => (
                <article
                  key={property.id}
                  className="flex flex-col overflow-hidden rounded-xl border border-black/5 bg-white shadow-[0_14px_34px_rgba(15,23,28,0.12)]"
                >
                  <div className="relative h-[150px] w-full lg:h-[132px]">
                    <Image
                      src={property.image}
                      alt={property.imageAlt}
                      fill
                      sizes="(min-width: 1024px) 270px, (min-width: 640px) 50vw, 100vw"
                      className="object-cover"
                    />
                    <span className="absolute top-3 left-3 rounded-md bg-white px-2.5 py-1 text-[12px] font-medium text-ink shadow-sm">
                      {property.tag}
                    </span>
                    <span
                      className={cn(
                        'absolute bottom-3 left-3 inline-flex items-center rounded-md bg-white px-2.5 py-1 text-[13px] font-bold shadow-sm',
                        property.developerTone === 'adani' && 'text-[#5b3ea8] lowercase',
                        property.developerTone === 'ace' && 'text-[#c8102e] italic',
                        property.developerTone === 'm3m' && 'text-[#2d6bd8]',
                      )}
                    >
                      {property.developer}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-3.5 lg:p-4">
                    <h3 className="text-[18px] leading-snug font-semibold text-ink">
                      {property.name}
                    </h3>
                    <p className="mt-1 text-[13.5px] text-ink-soft">{property.location}</p>
                    <p className="mt-2 text-[16px] font-semibold text-ink">{property.price}</p>
                    <p className="mt-0.5 text-[13px] text-ink-soft">{property.bhk}</p>

                    <div className="mt-2.5 mb-4 flex flex-wrap items-center justify-between gap-x-1.5 gap-y-1">
                      <span className="text-[11px] whitespace-nowrap text-ink-soft">
                        Possession: {property.possession}
                      </span>
                      <span className="rounded-full border border-emerald-500/70 px-1.5 py-[3px] text-[9px] leading-none font-medium whitespace-nowrap text-emerald-700">
                        Investment Score: {property.score}
                      </span>
                    </div>

                    <a
                      href={`${siteContact.emailHref}?subject=${encodeURIComponent(`Property enquiry: ${property.name}`)}`}
                      className={cn(
                        'mt-auto flex h-10 items-center justify-between rounded-md px-4 text-[13.5px] font-medium text-white transition-colors',
                        index === 0
                          ? 'bg-brand hover:bg-brand-deep'
                          : 'bg-[#9aa0a3] hover:bg-[#808689]',
                      )}
                    >
                      View Details
                      <ArrowRight aria-hidden="true" className="size-4" />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="mt-7 rounded-xl border border-dashed border-line bg-surface px-6 py-12 text-center">
              <p className="text-[18px] font-semibold text-ink">
                No projects match your search right now.
              </p>
              <p className="mx-auto mt-2 max-w-md text-[14px] text-ink-soft">
                {query.purpose === 'rent'
                  ? 'We don’t have rental listings in this selection yet. Switch to Buy or reset the search to see featured projects.'
                  : 'Try a different location, property type or filter to explore the featured projects.'}
              </p>
              <button
                type="button"
                onClick={resetSearch}
                className="mt-5 rounded-md bg-brand px-6 py-2.5 text-[14px] font-medium text-white transition-colors hover:bg-brand-deep"
              >
                Reset search
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Explore markets */}
      <section aria-labelledby="markets-heading" className="py-8 lg:pt-10 lg:pb-16">
        <div className="container-page">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-[15px] font-medium text-brand lg:text-[16px]">Explore Market</p>
              <h2
                id="markets-heading"
                className="mt-1 text-[19px] font-semibold tracking-tight text-ink lg:text-[21px]"
              >
                Fastest Growing Real Estate Markets in India
              </h2>
            </div>
            <p className="max-w-[450px] text-[15px] leading-relaxed text-ink-soft lg:text-right lg:text-[17px]">
              Explore high potential cities driving India&apos;s real estate growth and investment
              returns.
            </p>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:mt-7 lg:grid-cols-5 lg:gap-3.5">
            {markets.map((market) => (
              <article
                key={market.city}
                className="flex flex-col overflow-hidden rounded-lg border border-black/5 bg-white shadow-[0_12px_26px_rgba(15,23,28,0.12)]"
              >
                <div className="relative h-[104px] w-full lg:h-[110px]">
                  <Image
                    src={market.image}
                    alt={market.imageAlt}
                    fill
                    sizes="(min-width: 1024px) 220px, (min-width: 640px) 33vw, 50vw"
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col p-3.5 lg:p-4">
                  <h3 className="text-[17px] font-semibold text-ink">{market.city}</h3>
                  <p className="mt-1 text-[12.5px] text-ink-soft">
                    Avg Price{' '}
                    <span className="font-semibold text-ink">{market.price}</span> sq. ft.
                  </p>
                  <button
                    type="button"
                    onClick={() => exploreCity(market.city)}
                    className="mt-3 flex h-8 w-full items-center justify-between rounded-md border border-line bg-white px-2.5 text-[12px] font-medium text-ink-soft transition-colors hover:border-brand hover:text-brand"
                  >
                    Explore {market.city}
                    <ArrowRight aria-hidden="true" className="size-3.5" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
