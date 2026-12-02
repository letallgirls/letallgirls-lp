import { AwardLogos } from './AwardLogos'

/** The band of award logos under the hero. */
export function AwardLogosSection() {
  return (
    <section aria-label="Awards" className="px-6 py-10 md:py-12 border-y border-brave-primary/10">
      <div className="max-w-7xl mx-auto">
        <AwardLogos />
      </div>
    </section>
  )
}
