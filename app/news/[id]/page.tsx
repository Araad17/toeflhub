import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowRight, Calendar, Clock, PenLine, Sparkles } from 'lucide-react'
import { NewsCard, NewsTypeBadge } from '@/components/news/news-card'
import { ShareLinks } from '@/components/news/share-links'
import { Reveal } from '@/components/site/reveal'
import { LinkButton } from '@/components/site/primitives'
import { news } from '@/lib/data'

export function generateStaticParams() {
  return news.map((n) => ({ id: n.id }))
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params
  const item = news.find((n) => n.id === id)
  if (!item) return {}
  return { title: item.title, description: item.excerpt, openGraph: { images: [item.image], type: 'article' } }
}

export default async function NewsDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const item = news.find((n) => n.id === id)
  if (!item) notFound()

  const related = news.filter((n) => n.id !== item.id).slice(0, 3)

  return (
    <>
      <article>
        <header className="pt-28 md:pt-36">
          <div className="mx-auto flex max-w-4xl flex-col gap-6 px-5 md:px-8">
            <nav aria-label="مسیر صفحه" className="text-sm">
              <ol className="flex flex-wrap items-center gap-2 text-muted-foreground">
                <li><Link href="/" className="hover:text-primary">خانه</Link></li>
                <li aria-hidden="true">/</li>
                <li><Link href="/news" className="hover:text-primary">اخبار</Link></li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="line-clamp-1 text-foreground">{item.title}</li>
              </ol>
            </nav>
            <NewsTypeBadge type={item.type} className="self-start" />
            <h1 className="text-3xl font-black leading-tight text-balance text-foreground md:text-5xl">{item.title}</h1>
            <p className="text-lg leading-relaxed text-pretty text-muted-foreground">{item.excerpt}</p>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3 border-y border-border py-4 text-sm text-muted-foreground">
              <span className="inline-flex items-center gap-2">
                <PenLine className="size-4 text-primary" aria-hidden="true" />
                {item.author}
              </span>
              <span className="inline-flex items-center gap-2">
                <Calendar className="size-4 text-primary" aria-hidden="true" />
                <time>{item.date}</time>
              </span>
              <span className="inline-flex items-center gap-2">
                <Clock className="size-4 text-primary" aria-hidden="true" />
                {`زمان مطالعه: ${item.readTime}`}
              </span>
            </div>
          </div>
        </header>

        <Reveal className="mx-auto mt-10 max-w-5xl px-5 md:px-8">
          <img
            src={item.image || '/placeholder.svg'}
            alt={item.title}
            className="aspect-[16/9] w-full rounded-3xl object-cover shadow-2xl shadow-primary/10"
          />
        </Reveal>

        <div className="mx-auto grid max-w-5xl gap-12 px-5 py-14 md:px-8 lg:grid-cols-[1fr_16rem]">
          <div className="flex flex-col gap-6 text-lg leading-loose text-foreground/90">
            {item.body.map((p, i) => (
              <p key={i} className={i === 0 ? 'text-xl font-medium text-foreground' : undefined}>
                {p}
              </p>
            ))}

            {item.highlights && (
              <aside className="mt-4 rounded-3xl bg-primary p-8 text-primary-foreground">
                <h2 className="flex items-center gap-2 text-base font-bold text-accent">
                  <Sparkles className="size-4" aria-hidden="true" />
                  نکات کلیدی
                </h2>
                <ul className="mt-5 flex flex-col gap-3 text-base">
                  {item.highlights.map((h) => (
                    <li key={h} className="flex items-center gap-3">
                      <span className="size-2 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                      {h}
                    </li>
                  ))}
                </ul>
              </aside>
            )}
          </div>

          <aside className="flex flex-col gap-6 lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-3xl border border-border bg-card p-6">
              <h2 className="text-sm font-bold text-foreground">اشتراک‌گذاری</h2>
              <ShareLinks title={item.title} path={`/news/${item.id}`} />
            </div>
            <div className="rounded-3xl bg-accent p-6 text-accent-foreground">
              <p className="font-bold leading-relaxed">برای اطلاع از تازه‌ترین برنامه‌ها، همین حالا ثبت‌نام کنید.</p>
              <LinkButton href="/register" className="mt-4 h-10 w-full">
                ثبت‌نام آنلاین
              </LinkButton>
            </div>
          </aside>
        </div>
      </article>

      <section className="bg-secondary py-16 md:py-24">
        <div className="mx-auto flex max-w-7xl flex-col gap-10 px-5 md:px-8">
          <div className="flex items-end justify-between gap-4">
            <h2 className="text-2xl font-extrabold text-foreground md:text-3xl">مطالب دیگر</h2>
            <Link href="/news" className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline">
              <ArrowRight className="size-4" aria-hidden="true" />
              همه اخبار
            </Link>
          </div>
          <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {related.map((n) => (
              <li key={n.id} className="relative">
                <NewsCard item={n} />
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}
