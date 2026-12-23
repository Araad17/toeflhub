import Link from 'next/link'
import { Mail, MapPin, Phone } from 'lucide-react'
import { Logo } from './logo'
import { SocialLinks } from './social-links'
import { extraLinks, navLinks, programs, site } from '@/lib/data'

export function SiteFooter() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 md:grid-cols-2 md:px-8 lg:grid-cols-12">
        <div className="flex flex-col gap-5 lg:col-span-4">
          <Logo light />
          <p className="max-w-sm text-sm leading-relaxed text-primary-foreground/70">{site.description}</p>
          <SocialLinks light />
        </div>

        <nav aria-label="صفحات اصلی" className="lg:col-span-2">
          <h2 className="mb-5 text-sm font-bold text-accent">صفحات اصلی</h2>
          <ul className="flex flex-col gap-3 text-sm">
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-primary-foreground/75 transition-colors hover:text-accent">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="سیستم‌ها و برنامه‌ها" className="lg:col-span-3">
          <h2 className="mb-5 text-sm font-bold text-accent">سیستم‌ها و برنامه‌ها</h2>
          <ul className="flex flex-col gap-3 text-sm">
            {programs.slice(0, 5).map((p) => (
              <li key={p.slug}>
                <Link href={`/programs/${p.slug}`} className="text-primary-foreground/75 transition-colors hover:text-accent">
                  {p.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="lg:col-span-3">
          <h2 className="mb-5 text-sm font-bold text-accent">اطلاعات تماس</h2>
          <ul className="flex flex-col gap-4 text-sm text-primary-foreground/75">
            <li className="flex gap-3">
              <MapPin className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />
              <span className="leading-relaxed">{site.address}</span>
            </li>
            <li className="flex gap-3">
              <Phone className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />
              <a href={`tel:${site.phoneHref[0]}`} className="hover:text-accent" dir="ltr">
                {site.phone[0]}
              </a>
            </li>
            <li className="flex gap-3">
              <Mail className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />
              <a href={`mailto:${site.email}`} className="hover:text-accent">
                {site.email}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-primary-foreground/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-5 py-6 text-xs text-primary-foreground/60 md:flex-row md:px-8">
          <p>{`© ۱۴۰۵ ${site.name}. تمامی حقوق محفوظ است.`}</p>
          <ul className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            {extraLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="transition-colors hover:text-accent">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  )
}
