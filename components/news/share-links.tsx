'use client'

import { useState } from 'react'
import { Check, Link2, MessageCircle, Send } from 'lucide-react'

const SITE_URL = 'https://toeflhub.ir'

export function ShareLinks({ title, path }: { title: string; path: string }) {
  const [copied, setCopied] = useState(false)
  const url = `${SITE_URL}${path}`
  const text = encodeURIComponent(`${title}\n${url}`)

  const itemClass =
    'flex size-10 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground'

  return (
    <div className="mt-4 flex gap-2">
      <a href={`https://wa.me/?text=${text}`} target="_blank" rel="noopener noreferrer" className={itemClass} aria-label="اشتراک در واتساپ">
        <MessageCircle className="size-4" aria-hidden="true" />
      </a>
      <a href={`https://t.me/share/url?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}`} target="_blank" rel="noopener noreferrer" className={itemClass} aria-label="اشتراک در تلگرام">
        <Send className="size-4" aria-hidden="true" />
      </a>
      <button
        type="button"
        className={itemClass}
        aria-label={copied ? 'لینک کپی شد' : 'کپی لینک'}
        onClick={async () => {
          await navigator.clipboard.writeText(url).catch(() => {})
          setCopied(true)
          setTimeout(() => setCopied(false), 2000)
        }}
      >
        {copied ? <Check className="size-4" aria-hidden="true" /> : <Link2 className="size-4" aria-hidden="true" />}
      </button>
    </div>
  )
}
