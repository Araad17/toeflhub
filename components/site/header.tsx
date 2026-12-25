'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { Phone } from 'lucide-react'
import { Logo } from './logo'
import { buttonClass } from './primitives'
import { navLinks } from '@/lib/data'
import { cn } from '@/lib/utils'

export function SiteHeader() {
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const isActive = (href: string) => (href === '/' ? pathname === '/' : pathname.startsWith(href))

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 md:px-6 md:pt-4">
      <div
        className={cn(
          'mx-auto flex max-w-7xl flex-col items-stretch gap-[4px] rounded-2xl border px-3 py-1.5 transition-all duration-300 md:px-5 lg:flex-row lg:items-center lg:justify-between lg:gap-4 lg:py-2.5',
          scrolled
            ? 'border-border bg-card/90 shadow-lg shadow-primary/5 backdrop-blur-xl'
            : 'border-border/60 bg-card/80 backdrop-blur-md',
        )}
      >
        <Logo />

        <nav
          aria-label="منوی اصلی"
          className="w-full touch-pan-x overflow-x-auto overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:w-auto lg:overflow-visible"
        >
          <ul className="flex w-max min-w-full items-center gap-1 lg:w-auto lg:min-w-0">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={isActive(link.href) ? 'page' : undefined}
                  className={cn(
                    'relative shrink-0 rounded-full px-3 py-1.5 text-sm font-medium transition-colors lg:px-4 lg:py-2',
                    isActive(link.href)
                      ? 'bg-secondary text-primary'
                      : 'text-muted-foreground hover:text-foreground',
                  )}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Link href="/contact" className={buttonClass('primary', 'hidden h-10 px-5 lg:inline-flex')}>
            <Phone aria-hidden="true" />
            ارتباط با ما
          </Link>
        </div>
      </div>
    </header>
  )
}
