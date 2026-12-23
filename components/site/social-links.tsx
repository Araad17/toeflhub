import { Camera, MessageCircle, Play, Send } from 'lucide-react'
import { site } from '@/lib/data'
import { cn } from '@/lib/utils'

const socials = [
  { label: 'اینستاگرام', href: 'https://instagram.com/toeflhub', icon: Camera },
  { label: 'تلگرام', href: 'https://t.me/toeflhub', icon: Send },
  { label: 'واتساپ', href: site.whatsapp, icon: MessageCircle },
  { label: 'یوتیوب', href: 'https://youtube.com/@toeflhub', icon: Play },
]

export function SocialLinks({ light = false, withLabels = false }: { light?: boolean; withLabels?: boolean }) {
  return (
    <ul className={cn('flex flex-wrap gap-2', withLabels && 'gap-3')}>
      {socials.map(({ label, href, icon: Icon }) => (
        <li key={label}>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={withLabels ? undefined : label}
            className={cn(
              'flex items-center gap-2 rounded-full border transition-all duration-300 hover:-translate-y-0.5',
              withLabels ? 'px-4 py-2.5 text-sm font-medium' : 'size-10 justify-center',
              light
                ? 'border-primary-foreground/20 text-primary-foreground/80 hover:border-accent hover:bg-accent hover:text-accent-foreground'
                : 'border-border bg-card text-foreground hover:border-primary hover:bg-primary hover:text-primary-foreground',
            )}
          >
            <Icon className="size-4" aria-hidden="true" />
            {withLabels && label}
          </a>
        </li>
      ))}
    </ul>
  )
}
