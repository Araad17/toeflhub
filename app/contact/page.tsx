import type { Metadata } from 'next'
import { Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import { PageHero } from '@/components/site/primitives'
import { Reveal } from '@/components/site/reveal'
import { SocialLinks } from '@/components/site/social-links'
import { ContactForm } from '@/components/contact/contact-form'
import { site } from '@/lib/data'

export const metadata: Metadata = {
  title: 'ارتباط با ما',
  description: 'آدرس، شماره تماس، ایمیل، ساعات کاری و فرم تماس مرکز آموزشی تافل هاب.',
}

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="ارتباط با ما"
        title="خوشحال می‌شویم صدای شما را بشنویم"
        description="برای ثبت‌نام، مشاوره، همکاری یا هر پرسشی، از راه‌های زیر با ما در ارتباط باشید. تیم ما در کوتاه‌ترین زمان پاسخگو خواهد بود."
        image="/images/hero.png"
      />

      <section className="py-16 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 md:px-8 lg:grid-cols-12">
          <div className="flex flex-col gap-4 lg:col-span-5">
            <Reveal>
              <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
                <li className="flex gap-4 rounded-3xl border border-border bg-card p-6">
                  <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-secondary text-primary">
                    <MapPin className="size-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h2 className="font-bold text-foreground">آدرس</h2>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{site.address}</p>
                  </div>
                </li>
                <li className="flex gap-4 rounded-3xl border border-border bg-card p-6">
                  <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-secondary text-primary">
                    <Phone className="size-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h2 className="font-bold text-foreground">شماره تماس</h2>
                    <ul className="mt-1 flex flex-col gap-1 text-sm text-muted-foreground">
                      {site.phone.map((p, i) => (
                        <li key={p}>
                          <a href={`tel:${site.phoneHref[i]}`} dir="ltr" className="hover:text-primary">
                            {p}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
                <li className="flex gap-4 rounded-3xl border border-border bg-card p-6">
                  <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-secondary text-primary">
                    <Mail className="size-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h2 className="font-bold text-foreground">ایمیل</h2>
                    <a href={`mailto:${site.email}`} className="mt-1 block text-sm text-muted-foreground hover:text-primary">
                      {site.email}
                    </a>
                  </div>
                </li>
                <li className="flex gap-4 rounded-3xl bg-primary p-6 text-primary-foreground">
                  <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-accent text-accent-foreground">
                    <Clock className="size-5" aria-hidden="true" />
                  </span>
                  <div className="flex-1">
                    <h2 className="font-bold">ساعات کاری</h2>
                    <dl className="mt-2 flex flex-col gap-1.5 text-sm">
                      {site.hours.map((h) => (
                        <div key={h.day} className="flex justify-between gap-4">
                          <dt className="text-primary-foreground/75">{h.day}</dt>
                          <dd className="font-medium">{h.time}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                </li>
              </ul>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="flex flex-col gap-4 rounded-3xl border border-border bg-card p-6">
                <h2 className="font-bold text-foreground">ما را در شبکه‌های اجتماعی دنبال کنید</h2>
                <SocialLinks withLabels />
                <a
                  href={site.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-bold text-accent-foreground transition hover:brightness-105"
                >
                  <MessageCircle className="size-4" aria-hidden="true" />
                  گفتگوی سریع در واتساپ
                </a>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.1} className="lg:col-span-7">
            <ContactForm />
          </Reveal>
        </div>
      </section>

      <section aria-label="نقشه موقعیت مرکز" className="px-3 pb-20 md:px-6 md:pb-28">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-3xl border border-border">
          <iframe
            title="نقشه موقعیت مرکز آموزشی تافل هاب"
            src="https://www.openstreetmap.org/export/embed.html?bbox=51.405%2C35.715%2C51.425%2C35.730&layer=mapnik&marker=35.7225%2C51.415"
            className="h-96 w-full grayscale-[30%]"
            loading="lazy"
          />
        </div>
      </section>
    </>
  )
}
