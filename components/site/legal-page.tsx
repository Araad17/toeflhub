import Link from 'next/link'
import { PageHero } from './primitives'
import { site, toPersianDigits } from '@/lib/data'

export type LegalSection = { title: string; paragraphs: string[]; list?: string[] }

export function LegalPage({
  eyebrow,
  title,
  description,
  updated,
  sections,
}: {
  eyebrow: string
  title: string
  description: string
  updated: string
  sections: LegalSection[]
}) {
  return (
    <>
      <PageHero eyebrow={eyebrow} title={title} description={description} />
      <section className="py-16 md:py-24">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 md:px-8 lg:grid-cols-[15rem_1fr] lg:gap-16">
          <nav aria-label="فهرست مطالب" className="lg:sticky lg:top-28 lg:self-start">
            <p className="mb-4 text-sm font-bold text-foreground">فهرست مطالب</p>
            <ol className="flex flex-col gap-1 border-r-2 border-border">
              {sections.map((s, i) => (
                <li key={s.title}>
                  <a href={`#s-${i}`} className="-mr-0.5 block border-r-2 border-transparent py-1.5 pr-4 text-sm text-muted-foreground transition-colors hover:border-primary hover:text-primary">
                    {s.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <div className="flex flex-col gap-10">
            <p className="self-start rounded-full bg-secondary px-4 py-2 text-xs font-medium text-primary">{`آخرین به‌روزرسانی: ${updated}`}</p>
            {sections.map((s, i) => (
              <section key={s.title} id={`s-${i}`} className="scroll-mt-28">
                <h2 className="flex items-baseline gap-3 text-xl font-extrabold text-foreground md:text-2xl">
                  <span className="text-accent">{toPersianDigits(i + 1)}.</span>
                  {s.title}
                </h2>
                <div className="mt-4 flex flex-col gap-4 leading-loose text-muted-foreground">
                  {s.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                  {s.list && (
                    <ul className="flex flex-col gap-2">
                      {s.list.map((l) => (
                        <li key={l} className="flex gap-3">
                          <span className="mt-3 size-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                          {l}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </section>
            ))}
            <div className="rounded-3xl border border-border bg-card p-6 text-sm leading-relaxed text-muted-foreground">
              {'در صورت وجود هرگونه پرسش درباره این سند، از طریق '}
              <a href={`mailto:${site.email}`} className="font-semibold text-primary hover:underline">{site.email}</a>
              {' یا '}
              <Link href="/contact" className="font-semibold text-primary hover:underline">صفحه ارتباط با ما</Link>
              {' با ما در تماس باشید.'}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
