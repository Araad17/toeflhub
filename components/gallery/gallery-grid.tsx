'use client'

import { useCallback, useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react'
import { gallery, galleryCategories, toPersianDigits } from '@/lib/data'
import { cn } from '@/lib/utils'

export function GalleryGrid() {
  const [category, setCategory] = useState<(typeof galleryCategories)[number]>('همه')
  const [active, setActive] = useState<number | null>(null)

  const items = useMemo(
    () => (category === 'همه' ? gallery : gallery.filter((g) => g.category === category)),
    [category],
  )

  const close = useCallback(() => setActive(null), [])
  const step = useCallback(
    (dir: 1 | -1) => setActive((i) => (i === null ? i : (i + dir + items.length) % items.length)),
    [items.length],
  )

  useEffect(() => {
    if (active === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close()
      if (e.key === 'ArrowLeft') step(1)
      if (e.key === 'ArrowRight') step(-1)
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [active, close, step])

  const current = active !== null ? items[active] : null

  return (
    <div className="flex flex-col gap-10">
      <div role="group" aria-label="فیلتر دسته‌بندی تصاویر" className="flex flex-wrap justify-center gap-2">
        {galleryCategories.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setCategory(c)}
            aria-pressed={category === c}
            className={cn(
              'rounded-full px-5 py-2.5 text-sm font-medium transition-all',
              category === c
                ? 'bg-primary text-primary-foreground shadow-lg shadow-primary/20'
                : 'border border-border bg-card text-muted-foreground hover:border-primary/40 hover:text-foreground',
            )}
          >
            {c}
          </button>
        ))}
      </div>

      <motion.ul layout className="grid auto-rows-[14rem] grid-cols-2 gap-3 md:auto-rows-[16rem] md:grid-cols-4 md:gap-4">
        <AnimatePresence mode="popLayout">
          {items.map((item, i) => (
            <motion.li
              key={item.src}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.35 }}
              className={cn(i % 5 === 0 && 'md:col-span-2 md:row-span-2', i % 7 === 3 && 'col-span-2')}
            >
              <button
                type="button"
                onClick={() => setActive(i)}
                className="group relative size-full overflow-hidden rounded-3xl outline-none focus-visible:ring-4 focus-visible:ring-ring/40"
              >
                <img
                  src={item.src || '/placeholder.svg'}
                  alt={item.title}
                  className="size-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <span className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-primary/90 via-primary/20 to-transparent p-5 text-start opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                  <span className="text-xs font-bold text-accent">{item.category}</span>
                  <span className="mt-1 font-bold text-primary-foreground">{item.title}</span>
                </span>
                <span className="absolute top-4 left-4 flex size-9 items-center justify-center rounded-full bg-card/90 text-foreground opacity-0 transition-opacity group-hover:opacity-100" aria-hidden="true">
                  <Expand className="size-4" />
                </span>
              </button>
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>

      <AnimatePresence>
        {current && active !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={current.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex flex-col items-center justify-center gap-4 bg-foreground/90 p-4 backdrop-blur-sm"
            onClick={close}
          >
            <motion.figure
              key={current.src}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex max-h-full max-w-5xl flex-col gap-4"
              onClick={(e) => e.stopPropagation()}
            >
              <img src={current.src || '/placeholder.svg'} alt={current.title} className="max-h-[75vh] w-auto rounded-2xl object-contain" />
              <figcaption className="flex items-center justify-between gap-4 text-background">
                <span>
                  <span className="block text-xs font-bold text-accent">{current.category}</span>
                  <span className="font-bold">{current.title}</span>
                </span>
                <span className="text-sm text-background/70">
                  {`${toPersianDigits(active + 1)} از ${toPersianDigits(items.length)}`}
                </span>
              </figcaption>
            </motion.figure>

            <button type="button" onClick={close} aria-label="بستن" autoFocus className="absolute top-4 left-4 flex size-11 items-center justify-center rounded-full bg-background/10 text-background hover:bg-background/20">
              <X className="size-5" aria-hidden="true" />
            </button>
            <button type="button" onClick={(e) => { e.stopPropagation(); step(-1) }} aria-label="تصویر قبلی" className="absolute top-1/2 right-4 flex size-11 -translate-y-1/2 items-center justify-center rounded-full bg-background/10 text-background hover:bg-background/20">
              <ChevronRight className="size-5" aria-hidden="true" />
            </button>
            <button type="button" onClick={(e) => { e.stopPropagation(); step(1) }} aria-label="تصویر بعدی" className="absolute top-1/2 left-4 flex size-11 -translate-y-1/2 items-center justify-center rounded-full bg-background/10 text-background hover:bg-background/20">
              <ChevronLeft className="size-5" aria-hidden="true" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
