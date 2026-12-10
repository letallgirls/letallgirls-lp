import type { ReactNode } from 'react'

/**
 * A small speech bubble centred above its children, with an arrow pointing down at them.
 * It shows while they are hovered or hold keyboard focus.
 * Give the trigger `aria-describedby={id}` so screen readers read the text too.
 * Hidden below md: touch screens have no hover.
 */
export function Tooltip({ id, text, children }: { id: string; text: string; children: ReactNode }) {
  return (
    <span className="group/tip relative inline-flex">
      {children}
      <span
        id={id}
        role="tooltip"
        className="pointer-events-none absolute bottom-full left-1/2 z-30 mb-3 hidden w-max max-w-[16rem] -translate-x-1/2 rounded-lg bg-night px-3 py-2 text-center text-balance text-13 font-medium leading-[1.4] text-cloud-light opacity-0 shadow-lg transition-opacity duration-200 md:block group-hover/tip:opacity-100 group-focus-within/tip:opacity-100"
      >
        {text}
        <span aria-hidden className="absolute top-full left-1/2 -translate-x-1/2 border-x-[7px] border-t-[7px] border-x-transparent border-t-night" />
      </span>
    </span>
  )
}
