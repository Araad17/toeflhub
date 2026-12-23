import Link from 'next/link'
import { ArrowLeft, Clock, Sparkles } from 'lucide-react'
import { type Program, durationLabels } from '@/lib/data'
import { StatusBadge } from './status-badge'

export function ProgramCard({ program }: { program: Program }) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card transition-all duration-500 hover:-translate-y-1.5 hover:border-primary/30 hover:shadow-2xl hover:shadow-primary/10">
      <div className="relative aspect-[16/10] overflow-hidden">
        <img
          src={program.image || '/placeholder.svg'}
          alt={program.title}
          className="size-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute top-4 right-4 left-4 flex items-center justify-between">
          <StatusBadge status={program.status} />
          {program.isNewSystem && (
            <span className="inline-flex items-center gap-1 rounded-full bg-accent px-3 py-1 text-xs font-bold text-accent-foreground">
              <Sparkles className="size-3" aria-hidden="true" />
              سیستم جدید
            </span>
          )}
        </div>
      </div>
      <div className="flex flex-1 flex-col gap-3 p-6">
        <div className="flex items-center justify-between gap-2 text-xs text-muted-foreground">
          <span>
            {'دسته‌بندی: '}
            <span className="font-semibold text-primary">{program.category}</span>
          </span>
          <span className="inline-flex items-center gap-1">
            <Clock className="size-3.5" aria-hidden="true" />
            {durationLabels[program.duration]}
          </span>
        </div>
        <h3 className="text-xl font-bold leading-snug text-foreground text-balance">{program.title}</h3>
        <p className="flex-1 text-sm leading-relaxed text-muted-foreground">{program.summary}</p>
        <Link
          href={`/programs/${program.slug}`}
          className="mt-2 inline-flex items-center gap-2 text-sm font-bold text-primary after:absolute after:inset-0"
        >
          مشاهده جزئیات
          <ArrowLeft className="size-4 transition-transform duration-300 group-hover:-translate-x-1.5" aria-hidden="true" />
        </Link>
      </div>
    </article>
  )
}
