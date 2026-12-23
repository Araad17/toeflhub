import Link from 'next/link'
import { ArrowLeft, Calendar, Clock } from 'lucide-react'
import type { NewsItem } from '@/lib/data'
import { cn } from '@/lib/utils'

export function NewsTypeBadge({ type, className }: { type: NewsItem['type']; className?: string }) {
  return (
    <span
      className={cn(
        'rounded-full px-3 py-1 text-xs font-bold',
        type === 'اطلاعیه' && 'bg-accent text-accent-foreground',
        type === 'خبر' && 'bg-primary text-primary-foreground',
        type === 'برنامه جدید' && 'bg-secondary text-primary',
        className,
      )}
    >
      {type}
    </span>
  )
}

export function NewsCard({ item }: { item: NewsItem }) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-xl hover:shadow-primary/10">
      <div className="relative aspect-[16/10] overflow-hidden">
        <img
          src={item.image || '/placeholder.svg'}
          alt=""
          aria-hidden="true"
          className="size-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <NewsTypeBadge type={item.type} className="absolute top-4 right-4" />
      </div>
      <div className="flex flex-1 flex-col gap-3 p-6">
        <div className="flex items-center gap-4 text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1">
            <Calendar className="size-3.5" aria-hidden="true" />
            <time>{item.date}</time>
          </span>
          <span className="inline-flex items-center gap-1">
            <Clock className="size-3.5" aria-hidden="true" />
            {item.readTime}
          </span>
        </div>
        <h3 className="text-lg font-bold leading-snug text-balance text-foreground">
          <Link href={`/news/${item.id}`} className="after:absolute after:inset-0 focus-visible:outline-none">
            <span className="relative">{item.title}</span>
          </Link>
        </h3>
        <p className="line-clamp-2 text-sm leading-relaxed text-muted-foreground">{item.excerpt}</p>
        <span className="mt-auto inline-flex items-center gap-2 pt-2 text-sm font-semibold text-primary">
          ادامه مطلب
          <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-1" aria-hidden="true" />
        </span>
      </div>
    </article>
  )
}
