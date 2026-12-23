import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, ArrowRight, Check, Clock, Sparkles, Users } from 'lucide-react'
import { LinkButton } from '@/components/site/primitives'
import { Reveal } from '@/components/site/reveal'
import { StatusBadge } from '@/components/site/status-badge'
import { ProgramCard } from '@/components/site/program-card'
import { durationLabels, programs, toPersianDigits } from '@/lib/data'

export function generateStaticParams() {
  return programs.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const program = programs.find((p) => p.slug === slug)
  if (!program) return {}
  return { title: program.title, description: program.summary, openGraph: { images: [program.image] } }
}

export default async function ProgramDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const program = programs.find((p) => p.slug === slug)
  if (!program) notFound()

  const related = programs.filter((p) => p.slug !== program.slug).slice(0, 3)

  return (
    <>
      <section className="pt-28 pb-12 md:pt-36">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <Link href="/programs" className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-primary">
            <ArrowRight className="size-4" aria-hidden="true" />
            بازگشت به برنامه‌ها
          </Link>
          <div className="mt-8 grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <div className="flex flex-col gap-6">
              <div className="flex flex-wrap items-center gap-2">
                <StatusBadge status={program.status} className="border border-border" />
                {program.isNewSystem && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-accent px-3 py-1 text-xs font-bold text-accent-foreground">
                    <Sparkles className="size-3" aria-hidden="true" />
                    سیستم جدید
                  </span>
                )}
                <span className="rounded-full bg-secondary px-3 py-1 text-xs font-medium text-primary">{program.category}</span>
              </div>
              <h1 className="text-4xl font-black leading-tight text-balance text-foreground md:text-5xl">{program.title}</h1>
              <p className="text-lg leading-relaxed text-pretty text-muted-foreground">{program.description}</p>
              <dl className="flex flex-wrap gap-6 text-sm">
                <div className="flex items-center gap-2">
                  <Clock className="size-4 text-primary" aria-hidden="true" />
                  <dt className="text-muted-foreground">مدت:</dt>
                  <dd className="font-bold text-foreground">{durationLabels[program.duration]}</dd>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="size-4 text-primary" aria-hidden="true" />
                  <dt className="text-muted-foreground">مخاطبان:</dt>
                  <dd className="font-bold text-foreground">{program.audience.join('، ')}</dd>
                </div>
              </dl>
              <div className="flex flex-wrap gap-3">
                <LinkButton href={`/register?program=${program.slug}`}>
                  {program.accessLabel}
                  <ArrowLeft aria-hidden="true" />
                </LinkButton>
                <LinkButton href="/contact" variant="outline">
                  درخواست مشاوره
                </LinkButton>
              </div>
            </div>
            <Reveal>
              <img
                src={program.image || '/placeholder.svg'}
                alt={program.title}
                className="aspect-[4/3] w-full rounded-t-[12rem] rounded-b-3xl border-8 border-card object-cover shadow-2xl shadow-primary/15"
              />
            </Reveal>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="mx-auto grid max-w-7xl gap-6 px-5 md:px-8 lg:grid-cols-3">
          <Reveal className="h-full">
            <div className="h-full rounded-3xl bg-primary p-8 text-primary-foreground">
              <h2 className="text-xl font-bold text-accent">اهداف</h2>
              <ul className="mt-6 flex flex-col gap-4">
                {program.goals.map((g) => (
                  <li key={g} className="flex gap-3 leading-relaxed">
                    <Check className="mt-1 size-4 shrink-0 text-accent" aria-hidden="true" />
                    {g}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
          <Reveal delay={0.1} className="h-full">
            <div className="h-full rounded-3xl border border-border bg-card p-8">
              <h2 className="text-xl font-bold text-foreground">ویژگی‌ها و امکانات</h2>
              <ul className="mt-6 flex flex-col gap-4">
                {program.features.map((f) => (
                  <li key={f} className="flex gap-3 leading-relaxed text-muted-foreground">
                    <Check className="mt-1 size-4 shrink-0 text-primary" aria-hidden="true" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
          <Reveal delay={0.2} className="h-full">
            <div className="h-full rounded-3xl border border-border bg-card p-8">
              <h2 className="text-xl font-bold text-foreground">مراحل استفاده</h2>
              <ol className="mt-6 flex flex-col gap-4">
                {program.steps.map((s, i) => (
                  <li key={s} className="flex items-center gap-4">
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-accent text-sm font-black text-accent-foreground">
                      {toPersianDigits(i + 1)}
                    </span>
                    <span className="leading-relaxed text-foreground">{s}</span>
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-secondary py-16 md:py-24">
        <div className="mx-auto flex max-w-7xl flex-col gap-10 px-5 md:px-8">
          <h2 className="text-2xl font-extrabold text-foreground md:text-3xl">برنامه‌های مرتبط</h2>
          <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {related.map((p) => (
              <li key={p.slug}>
                <ProgramCard program={p} />
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}
