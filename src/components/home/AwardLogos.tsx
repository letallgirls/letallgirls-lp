import { useId, type MouseEvent } from 'react'
import { Link } from 'react-router-dom'
import { awardOrgs, type AwardOrgKey } from '../../constants/awards'
import { AwardMark } from './AwardMark'
import { Tooltip } from '../ui/Tooltip'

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

/**
 * A row of the award organizations' logos under a small label, each one taking the visitor to the awards section.
 * From md up the row wraps and stays centred, so it never grows wider than its column.
 * Hovering or focusing a logo shows one sentence on what that organization gave us.
 */
export function AwardLogos() {
  // The row is drawn twice on the home page (under the hero and in the footer), so tooltip ids need a prefix.
  const idPrefix = useId()
  const keys = Object.keys(awardOrgs) as AwardOrgKey[]
  return (
    <>
      <p className="text-center text-13 text-label font-semibold uppercase tracking-widest text-night/50 mb-6">
        Awards and recognition
      </p>
      <ul className="grid grid-cols-3 gap-x-8 gap-y-6 md:flex md:flex-wrap md:items-center md:justify-center md:gap-x-14 md:gap-y-6">
        {keys.map((key) => {
          const tipId = `${idPrefix}-${key}`
          return (
            <li key={key} className="flex items-center justify-center">
              <Tooltip id={tipId} text={awardOrgs[key].recognition}>
                <Link
                  to="/#awards"
                  onClick={scrollToAwards}
                  aria-label={`${awardOrgs[key].name}, see our awards`}
                  aria-describedby={tipId}
                >
                  <AwardMark
                    org={key}
                    wordmarkClass="text-25"
                    className={`${LOGO_HEIGHT_CLASS[key]} max-w-[8rem] grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition duration-300`}
                  />
                </Link>
              </Tooltip>
            </li>
          )
        })}
      </ul>
    </>
  )
}
