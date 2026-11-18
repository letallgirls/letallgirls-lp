import { Reveal } from '../ui/Reveal'

const IF_RED = '#ed1c24'

const juryStatement =
  'A single device gives individual learning support to 25 students without being connected to internet, eliminating distractions. Especially useful in large classes with overburdened teachers, and for students who miss school and need to catch up on missed lessons.'

/** The iF mark (red square with the white "iF"), redrawn from the public domain iF logo on Wikimedia Commons. */
function IfMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 65.73 65.73" className={className} role="img" aria-label="iF">
      <rect width="65.73" height="65.73" fill={IF_RED} />
      <g fill="#fff">
        <circle cx="19.49" cy="19.55" r="6.3" />
        <rect x="14.1" y="27.77" width="10.98" height="24.71" />
        <rect x="27.83" y="14.04" width="10.98" height="38.44" />
        <rect x="41.56" y="14.04" width="10.98" height="10.98" />
        <rect x="41.56" y="27.77" width="10.98" height="10.98" />
      </g>
    </svg>
  )
}

/** The prize label as it appears on the certificate: the iF mark next to a red outlined name box. */
function PrizeLabel() {
  return (
    <div className="inline-flex items-stretch gap-1.5" aria-label="iF Social Impact Prize 2026">
      <IfMark className="h-14 w-14 md:h-16 md:w-16 shrink-0" />
      <div
        className="flex flex-col justify-center px-3 border-2 font-semibold uppercase leading-[1.1] text-13 md:text-16 tracking-wide"
        style={{ borderColor: IF_RED, color: IF_RED }}
        aria-hidden
      >
        <span>Social Impact</span>
        <span>Prize 2026</span>
      </div>
    </div>
  )
}

export function AwardsSection() {
  return (
    <section id="awards" className="py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <Reveal className="max-w-3xl mb-16">
          <span className="text-13 text-label font-semibold text-brave-primary uppercase tracking-widest">
            Awards
          </span>
          <h2 className="text-39 md:text-49 font-semibold mt-4 leading-[1.1] tracking-tight">
            Recognized for bringing learning offline.
          </h2>
        </Reveal>

        <Reveal delay={0.07}>
          <article className="rounded-2xl md:rounded-3xl bg-cloud-light border border-brave-primary/10 p-8 md:p-12 grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-10 lg:gap-16">
            <div className="flex flex-col gap-6">
              <PrizeLabel />
              <div>
                <span className="text-13 text-label font-semibold uppercase tracking-widest text-blossom-extra">
                  Winner · 2026
                </span>
                <h3 className="text-25 md:text-31 font-semibold mt-2 leading-[1.2]">
                  iF Social Impact Prize
                </h3>
                <p className="mt-3 text-night/60 font-medium leading-[1.4]">
                  Awarded to DIDI: Offline AI Tutor for Schools, in the category UN Sustainable
                  Development Goal 4, Quality Education.
                </p>
              </div>
            </div>

            <figure className="pl-6 md:pl-8 border-l-4 border-brave-primary/30 flex flex-col justify-center">
              <blockquote className="text-20 md:text-23 leading-[1.6] font-medium text-night/80 italic tracking-tight">
                "{juryStatement}"
              </blockquote>
              <figcaption className="mt-6 text-14 font-semibold text-night/60">
                · Jury statement, iF Social Impact Prize 2026
              </figcaption>
            </figure>
          </article>
        </Reveal>
      </div>
    </section>
  )
}
