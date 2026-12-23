'use client'

import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Search } from 'lucide-react'
import { NewsCard } from './news-card'
import { news, newsTypes } from '@/lib/data'
import { cn } from '@/lib/utils'

export function NewsExplorer() {
  const [type, setType] = useState<(typeof newsTypes)[number]>('همه')
  const [query, setQuery] = useState('')

  const items = useMemo(() => {
    const q = query.trim()
    return news.filter(
      (n) => (type === 'همه' || n.type === type) && (!q || n.title.includes(q) || n.excerpt.includes(q)),
    )
  }, [type, query])

  return (
    <div className="flex flex-col gap-10">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div role="group" aria-label="فیلتر نوع مطلب" className="flex flex-wrap gap-2">
          {newsTypes.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setType(t)}
              aria-pressed={type === t}
              className={cn(
                'rounded-full px-5 py-2.5 text-sm font-medium transition-all',
                type === t
                  ? 'bg-primary text-primary-foreground shadow-lg shadow-primary/20'
                  : 'border border-border bg-card text-muted-foreground hover:border-primary/40 hover:text-foreground',
              )}
            >
              {t}
            </button>
          ))}
        </div>
        <label className="relative md:w-72">
          <span className="sr-only">جستجو در اخبار</span>
          <Search className="pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="جستجو در اخبار..."
            className="h-11 w-full rounded-full border border-input bg-card pr-11 pl-4 text-sm text-foreground outline-none transition placeholder:text-muted-foreground focus:border-primary focus:ring-4 focus:ring-ring/15"
          />
        </label>
      </div>

      <p className="sr-only" aria-live="polite">{`${items.length} مطلب یافت شد`}</p>

      {items.length === 0 ? (
        <p className="rounded-3xl border border-dashed border-border bg-card p-12 text-center text-muted-foreground">
          مطلبی با این مشخصات پیدا نشد.
        </p>
      ) : (
        <motion.ul layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {items.map((item) => (
              <motion.li
                key={item.id}
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.3 }}
                className="relative"
              >
                <NewsCard item={item} />
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      )}
    </div>
  )
}
