import { awardOrgs, type AwardOrgKey } from '../../constants/awards'

/**
 * Draws one award organization's mark: its logo, or a text wordmark when it has no usable logo.
 * Both get the same sizing class so they line up in a row.
 */
export function AwardMark({
  org,
  className = '',
  wordmarkClass = 'text-20',
}: {
  org: AwardOrgKey
  className?: string
  /** Text size for the wordmark, so it matches the logo height beside it. */
  wordmarkClass?: string
}) {
  const o = awardOrgs[org]
  if ('wordmark' in o) {
    return (
      <span
        role="img"
        aria-label={o.name}
        title={o.name}
        className={`inline-flex items-center font-bold tracking-tight leading-none text-night ${wordmarkClass} ${className}`}
      >
        {o.wordmark}
      </span>
    )
  }
  return <img src={o.logo} alt={o.name} className={`w-auto object-contain ${className}`} />
}
