import { type ProgramStatus, statusLabels } from '@/lib/data'
import { cn } from '@/lib/utils'

export function StatusBadge({ status, className }: { status: ProgramStatus; className?: string }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold backdrop-blur',
        status === 'active' && 'bg-card/95 text-primary',
        status === 'upcoming' && 'bg-primary/90 text-primary-foreground',
        status === 'development' && 'bg-foreground/80 text-primary-foreground',
        className,
      )}
    >
      <span
        className={cn(
          'size-1.5 rounded-full',
          status === 'active' ? 'animate-pulse bg-primary' : 'bg-accent',
        )}
        aria-hidden="true"
      />
      {statusLabels[status]}
    </span>
  )
}
