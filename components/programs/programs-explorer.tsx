'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { Search } from 'lucide-react'
import { useMemo, useState } from 'react'
import { ProgramCard } from '@/components/site/program-card'
import {
  type ProgramDuration,
  type ProgramStatus,
  categories,
  durationLabels,
  programs,
  statusLabels,
} from '@/lib/data'
import { cn } from '@/lib/utils'

type Filter<T extends string> = T | 'all'

export function ProgramsExplorer() {
  const [category, setCategory] = useState('همه')
  const [status, setStatus] = useState<Filter<ProgramStatus>>('all')
  const [duration, setDuration] = useState<Filter<ProgramDuration>>('all')
  const [query, setQuery] = useState('')

  const filtered = useMemo(
    () =>
      programs.filter(
        (p) =>
          (category === 'همه' || p.category === category) &&
          (status === 'all' || p.status === status) &&
          (duration === 'all' || p.duration === duration) &&
          (query.trim() === '' || p.title.includes(query.trim()) || p.summary.includes(query.trim())),
      ),
    [category, status, duration, query],
  )

  return (
    <section className="py-16 md:py-24">
      <div className="mx-auto flex max-w-7xl flex-col gap-10 px-5 md:px-8">
        <div className="flex flex-col gap-5 rounded-3xl border border-border bg-card p-5 md:p-6">
          <div role="group" aria-label="دسته‌بندی برنامه‌ها" className="flex flex-wrap gap-2">
            {categories.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCategory(c)}
                aria-pressed={category === c}
                className={cn(
                  'rounded-full px-4 py-2 text-sm font-medium transition-all',
                  category === c
                    ? 'bg-primary text-primary-foreground shadow-md shadow-primary/20'
                    : 'bg-secondary text-secondary-foreground hover:bg-border',
                )}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="grid gap-3 md:grid-cols-[1fr_auto_auto]">
            <label className="relative">
              <span className="sr-only">جستجوی برنامه</span>
              <Search className="pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="جستجو در برنامه‌ها..."
                className="h-11 w-full rounded-full border border-input bg-background pr-11 pl-4 text-sm outline-none focus:border-primary focus:ring-4 focus:ring-ring/15"
              />
            </label>
            <label className="flex items-center gap-2 text-sm text-muted-foreground">
              <span>وضعیت:</span>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as Filter<ProgramStatus>)}
                className="h-11 rounded-full border border-input bg-background px-4 text-sm text-foreground outline-none focus:border-primary"
              >
                <option value="all">همه</option>
                {(Object.keys(statusLabels) as ProgramStatus[]).map((s) => (
                  <option key={s} value={s}>
                    {statusLabels[s]}
                  </option>
                ))}
              </select>
            </label>
            <label className="flex items-center gap-2 text-sm text-muted-foreground">
              <span>مدت:</span>
              <select
                value={duration}
                onChange={(e) => setDuration(e.target.value as Filter<ProgramDuration>)}
                className="h-11 rounded-full border border-input bg-background px-4 text-sm text-foreground outline-none focus:border-primary"
              >
                <option value="all">همه</option>
                {(Object.keys(durationLabels) as ProgramDuration[]).map((d) => (
                  <option key={d} value={d}>
                    {durationLabels[d]}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </div>

        <p className="text-sm text-muted-foreground" aria-live="polite">
          {`${new Intl.NumberFormat('fa-IR').format(filtered.length)} برنامه یافت شد`}
        </p>

        {filtered.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-border py-20 text-center text-muted-foreground">
            برنامه‌ای با این مشخصات یافت نشد. فیلترها را تغییر دهید.
          </div>
        ) : (
          <motion.ul layout className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {filtered.map((p) => (
                <motion.li
                  key={p.slug}
                  layout
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.3 }}
                >
                  <ProgramCard program={p} />
                </motion.li>
              ))}
            </AnimatePresence>
          </motion.ul>
        )}
      </div>
    </section>
  )
}
