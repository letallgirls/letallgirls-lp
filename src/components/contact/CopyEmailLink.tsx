import { useEffect, useRef, useState } from 'react'

const COPIED_MS = 2000

/**
 * An email address that, when clicked, opens the mail program (it is a plain mailto link) and also copies the
 * address to the clipboard, for visitors who write from webmail and have no mail program set up.
 * Where the clipboard cannot be written, the click still opens the mail program.
 */
export function CopyEmailLink({ email, className }: { email: string; className?: string }) {
  const [copied, setCopied] = useState(false)
  const timer = useRef<number | undefined>(undefined)

  useEffect(() => () => window.clearTimeout(timer.current), [])

  const onClick = () => {
    navigator.clipboard?.writeText(email).then(
      () => {
        setCopied(true)
        window.clearTimeout(timer.current)
        timer.current = window.setTimeout(() => setCopied(false), COPIED_MS)
      },
      () => {},
    )
  }

  return (
    <a href={`mailto:${email}`} onClick={onClick} title="Email us (the address is also copied)" className={className}>
      <span aria-live="polite">{copied ? 'Copied to clipboard' : email}</span>
    </a>
  )
}
