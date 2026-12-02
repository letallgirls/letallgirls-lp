import type { MouseEvent } from 'react'
import { Link } from 'react-router-dom'
import { awardOrgs, type AwardOrgKey } from '../../constants/awards'
import { AwardMark } from './AwardMark'

const LOGO_HEIGHT_CLASS: Record<AwardOrgKey, string> = {
  if: 'h-8 md:h-9',
  gsea: 'h-7 md:h-8',
  fetch: 'h-5 md:h-6',
  efest: 'h-9 md:h-10',
  babson: 'h-9 md:h-10',
}

/**
 * Scrolls to the awards section when it is on this page.
 * The Layout only scrolls when the hash changes, so a second click on /#awards would do nothing without this.
 */
function scrollToAwards(e: MouseEvent) {
  const el = document.getElementById('awards')
  if (!el) return
  e.preventDefault()
  el.scrollIntoView({ behavior: 'smooth' })
  if (window.location.hash !== '#awards') history.replaceState(null, '', '/#awards')
}

/** A row of the award organizations' logos, each one taking the visitor to the awards section. */
export function AwardLogos() {
  return (
    <ul className="grid grid-cols-3 md:flex md:items-center md:justify-between gap-x-8 gap-y-6">
      {(Object.keys(awardOrgs) as AwardOrgKey[]).map((key) => (
        <li key={key} className="flex items-center justify-center md:justify-start">
          <Link to="/#awards" onClick={scrollToAwards} aria-label={`${awardOrgs[key].name}, see our awards`}>
            <AwardMark
              org={key}
              wordmarkClass="text-25"
              className={`${LOGO_HEIGHT_CLASS[key]} max-w-[8rem] grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition duration-300`}
            />
          </Link>
        </li>
      ))}
    </ul>
  )
}
