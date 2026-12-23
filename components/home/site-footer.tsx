import Image from 'next/image'

import { footerBlurb, footerColumns, siteContact } from '@/data/site'

export function SiteFooter() {
  return (
    <footer className="bg-black text-white">
      <div className="container-page grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.55fr_1.35fr_0.85fr_0.75fr] lg:gap-12 lg:py-20">
        <div>
          <a href="#top" aria-label="InvestoXpert home" className="inline-flex">
            <Image
              src="/images/logo.png"
              alt="InvestoXpert"
              width={1272}
              height={424}
              className="h-12 w-auto lg:h-14"
            />
          </a>
          <p className="mt-5 max-w-[330px] text-[14px] leading-[1.7] text-white/90">
            {footerBlurb}
          </p>
        </div>

        <div>
          <h2 className="text-[15px] font-semibold text-white">Contact Us</h2>
          <address className="mt-4 space-y-3 text-[14px] leading-[1.65] text-white/90 not-italic">
            <p className="max-w-[260px]">{siteContact.address}</p>
            <p>
              CALL US:{' '}
              <a href={siteContact.phoneHref} className="transition-colors hover:text-brand">
                {siteContact.phoneDisplay}
              </a>
            </p>
            <p>
              MAIL US:{' '}
              <a href={siteContact.emailHref} className="transition-colors hover:text-brand">
                {siteContact.emailDisplay}
              </a>
            </p>
          </address>
        </div>

        {footerColumns.map((column) => (
          <nav key={column.title} aria-label={column.title}>
            <h2 className="text-[15px] font-semibold text-white">{column.title}</h2>
            <ul className="mt-4 space-y-3 text-[14px] text-white/90">
              {column.links.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    {...(link.external ? { target: '_blank', rel: 'noreferrer' } : {})}
                    className="transition-colors hover:text-brand"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
    </footer>
  )
}
