import Link from 'next/link'
import type { ComponentProps, ReactNode } from 'react'
import { cn } from '@/lib/utils'

const base =
  'inline-flex items-center justify-center gap-2 rounded-full px-6 h-12 text-sm font-semibold transition-all duration-300 outline-none focus-visible:ring-4 focus-visible:ring-ring/30 [&_svg]:size-4 [&_svg]:transition-transform hover:[&_svg]:-translate-x-1'

const variants = {
  primary: 'bg-primary text-primary-foreground hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/20',
  accent: 'bg-accent text-accent-foreground hover:brightness-105 hover:shadow-lg hover:shadow-accent/30',
  outline: 'border border-border bg-card text-foreground hover:border-primary/40 hover:bg-secondary',
  ghostLight: 'border border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10',
}

export function LinkButton({
  variant = 'primary',
  className,
  ...props
}: ComponentProps<typeof Link> & { variant?: keyof typeof variants }) {
  return <Link className={cn(base, variants[variant], className)} {...props} />
}

export function buttonClass(variant: keyof typeof variants = 'primary', className?: string) {
  return cn(base, variants[variant], className)
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'start',
  light = false,
}: {
  eyebrow: string
  title: ReactNode
  description?: string
  align?: 'start' | 'center'
  light?: boolean
}) {
  return (
    <div className={cn('flex max-w-2xl flex-col gap-4', align === 'center' && 'mx-auto items-center text-center')}>
      <span
        className={cn(
          'inline-flex items-center gap-2 text-sm font-semibold',
          light ? 'text-accent' : 'text-primary',
        )}
      >
        <span className="h-px w-8 bg-accent" aria-hidden="true" />
        {eyebrow}
      </span>
      <h2
        className={cn(
          'text-3xl font-extrabold leading-tight text-balance md:text-4xl',
          light ? 'text-primary-foreground' : 'text-foreground',
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            'text-base leading-relaxed text-pretty md:text-lg',
            light ? 'text-primary-foreground/75' : 'text-muted-foreground',
          )}
        >
          {description}
        </p>
      )}
    </div>
  )
}

export function PageHero({
  eyebrow,
  title,
  description,
  image,
}: {
  eyebrow: string
  title: string
  description: string
  image?: string
}) {
  return (
    <section className="relative overflow-hidden bg-primary text-primary-foreground">
      {image && (
        <img
          src={image || '/placeholder.svg'}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 size-full object-cover opacity-20"
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-l from-primary via-primary/90 to-primary/60" aria-hidden="true" />
      <div className="relative mx-auto flex max-w-7xl flex-col gap-5 px-5 pt-36 pb-20 md:px-8 md:pt-44 md:pb-28">
        <span className="inline-flex items-center gap-2 text-sm font-semibold text-accent">
          <span className="h-px w-8 bg-accent" aria-hidden="true" />
          {eyebrow}
        </span>
        <h1 className="max-w-3xl text-4xl font-extrabold leading-tight text-balance md:text-6xl">{title}</h1>
        <p className="max-w-2xl text-lg leading-relaxed text-pretty text-primary-foreground/75">{description}</p>
      </div>
      <div className="relative h-1 bg-accent" aria-hidden="true" />
    </section>
  )
}
