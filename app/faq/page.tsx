import type { Metadata } from 'next'
import { MessageCircle, Phone, Plus } from 'lucide-react'
import { LinkButton, PageHero } from '@/components/site/primitives'
import { Reveal } from '@/components/site/reveal'
import { faqs, site } from '@/lib/data'

export const metadata: Metadata = {
  title: 'پرسش‌های متداول',
  description: 'پاسخ پرسش‌های رایج درباره ثبت‌نام، شهریه، سامانه هوشمند تافل هاب و کلاس‌های مرکز.',
}

export default function FaqPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.flatMap((g) =>
      g.items.map((i) => ({ '@type': 'Question', name: i.q, acceptedAnswer: { '@type': 'Answer', text: i.a } })),
    ),
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageHero
        eyebrow="پرسش‌های متداول"
        title="پاسخ سؤال‌های شما، پیش از آنکه بپرسید"
        description="رایج‌ترین پرسش‌های خانواده‌ها و فراگیران را اینجا گردآوری کرده‌ایم. اگر پاسخ خود را نیافتید، با ما تماس بگیرید."
      />

      <section className="py-16 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 md:px-8 lg:grid-cols-[16rem_1fr] lg:gap-16">
          <nav aria-label="دسته‌بندی پرسش‌ها" className="lg:sticky lg:top-28 lg:self-start">
            <ul className="flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible">
              {faqs.map((g, i) => (
                <li key={g.group} className="shrink-0">
                  <a
                    href={`#faq-${i}`}
                    className="block rounded-2xl border border-border bg-card px-5 py-3 text-sm font-medium text-foreground transition-colors hover:border-primary hover:text-primary"
                  >
                    {g.group}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex flex-col gap-14">
            {faqs.map((g, gi) => (
              <section key={g.group} id={`faq-${gi}`} aria-labelledby={`faq-h-${gi}`} className="scroll-mt-28">
                <Reveal>
                  <h2 id={`faq-h-${gi}`} className="mb-6 flex items-center gap-3 text-2xl font-extrabold text-foreground">
                    <span className="h-px w-8 bg-accent" aria-hidden="true" />
                    {g.group}
                  </h2>
                </Reveal>
                <div className="flex flex-col gap-3">
                  {g.items.map((item, i) => (
                    <Reveal key={item.q} delay={i * 0.05}>
                      <details className="group rounded-3xl border border-border bg-card transition-colors open:border-primary/30 open:shadow-lg open:shadow-primary/5">
                        <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-6 font-bold text-foreground [&::-webkit-details-marker]:hidden">
                          {item.q}
                          <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-secondary text-primary transition-transform duration-300 group-open:rotate-45 group-open:bg-accent group-open:text-accent-foreground">
                            <Plus className="size-4" aria-hidden="true" />
                          </span>
                        </summary>
                        <p className="px-6 pb-6 leading-relaxed text-muted-foreground">{item.a}</p>
                      </details>
                    </Reveal>
                  ))}
                </div>
              </section>
            ))}

            <Reveal>
              <div className="flex flex-col items-start gap-6 rounded-3xl bg-primary p-8 text-primary-foreground md:flex-row md:items-center md:justify-between md:p-10">
                <div>
                  <h2 className="text-xl font-bold">پاسخ سؤال خود را پیدا نکردید؟</h2>
                  <p className="mt-2 text-primary-foreground/75">کارشناسان ما آماده پاسخگویی به شما هستند.</p>
                </div>
                <div className="flex flex-wrap gap-3">
                  <LinkButton href="/contact" variant="accent">
                    <MessageCircle aria-hidden="true" />
                    ارسال پیام
                  </LinkButton>
                  <a href={`tel:${site.phoneHref[0]}`} className="inline-flex h-12 items-center gap-2 rounded-full border border-primary-foreground/30 px-6 text-sm font-semibold hover:bg-primary-foreground/10">
                    <Phone className="size-4" aria-hidden="true" />
                    <span dir="ltr">{site.phone[0]}</span>
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  )
}
