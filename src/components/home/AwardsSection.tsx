import { Reveal } from '../ui/Reveal'
import { awardOrgs, headlineAwards, moreAwards, IF_WINNER_URL, type HeadlineAward } from '../../constants/awards'
import { EXTERNAL_LINK_PROPS, GOFUNDME_URL } from '../../constants/links'
import { AwardMark } from './AwardMark'

const IF_RED = '#ed1c24'

const CARD_CLASS = 'rounded-2xl md:rounded-3xl bg-cloud-light border border-brave-primary/10'

const juryStatement =
  'A single device gives individual learning support to 25 students without being connected to internet, eliminating distractions. Especially useful in large classes with overburdened teachers, and for students who miss school and need to catch up on missed lessons.'

/** The prize label as it appears on the certificate: the iF mark next to a red outlined name box. */
function PrizeLabel() {
  return (
    <div className="inline-flex items-stretch gap-1.5" aria-label="iF Social Impact Prize 2026">
      <img src={awardOrgs.if.logo} alt="" className="h-14 w-14 md:h-16 md:w-16 shrink-0" />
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

/** The newest award, shown large with the jury statement. */
function FeaturedPrize() {
  return (
    <article className={`${CARD_CLASS} p-8 md:p-10 flex flex-col gap-8 lg:grid lg:grid-cols-2 lg:gap-12 lg:items-center`}>
      <div className="flex flex-col gap-8">
        <PrizeLabel />
        <div>
          <span className="text-13 text-label font-semibold uppercase tracking-widest text-blossom-extra">
            Winner · 2026
          </span>
          <h3 className="text-25 md:text-31 font-semibold mt-2 leading-[1.2]">iF Social Impact Prize</h3>
          <p className="mt-3 text-night/60 font-medium leading-[1.5] max-w-xl">
            From iF International Forum Design, the organization behind the iF Design Award. Given to
            DIDI: Offline AI Tutor for Schools, in the category UN Sustainable Development Goal 4,
            Quality Education.
          </p>
        </div>
      </div>

      <figure className="pl-6 border-l-4 border-brave-primary/30">
        <blockquote className="text-16 md:text-20 leading-[1.6] font-medium text-night/80 italic tracking-tight">
          "{juryStatement}"
        </blockquote>
        <figcaption className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-13 font-semibold text-night/60">
          <span>Jury statement</span>
          <a
            href={IF_WINNER_URL}
            {...EXTERNAL_LINK_PROPS}
            className="text-brave-primary underline decoration-brave-primary/30 hover:decoration-current transition-colors"
          >
            See the winner page
          </a>
        </figcaption>
      </figure>
    </article>
  )
}

/** One of the two awards under the iF prize: logo, one big number, a line of context. */
function HeadlineCard({ award }: { award: HeadlineAward }) {
  return (
    <article className={`${CARD_CLASS} h-full p-8 md:p-10 flex flex-col`}>
      <AwardMark org={award.org} className="h-7 max-w-[7rem] self-start" wordmarkClass="text-25" />
      <p className="mt-8 text-49 font-semibold leading-none tracking-tight text-brave-primary">{award.stat}</p>
      <h3 className="mt-3 text-20 font-semibold leading-[1.3]">{award.title}</h3>
      <p className="mt-1 text-13 text-label font-semibold uppercase tracking-wider text-brave-primary/70">
        {award.meta}
      </p>
      <p className="mt-3 text-night/60 font-medium leading-[1.5]">{award.blurb}</p>
      {award.source && (
        <a
          href={award.source.url}
          {...EXTERNAL_LINK_PROPS}
          className="mt-auto pt-6 self-start text-13 font-semibold text-brave-primary underline decoration-brave-primary/30 hover:decoration-current transition-colors"
        >
          {award.source.label} ↗
        </a>
      )}
    </article>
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
          <p className="mt-6 text-20 text-night/60 font-medium leading-[1.5]">
            Top 6 in the world at the Global Student Entrepreneur Awards, and more than $50,000 in
            prize funding.
          </p>
        </Reveal>

        <Reveal delay={0.05}>
          <FeaturedPrize />
        </Reveal>
        <div className="mt-6 grid md:grid-cols-2 gap-6">
          {headlineAwards.map((a, i) => (
            <Reveal key={a.title} delay={0.1 + 0.05 * i}>
              <HeadlineCard award={a} />
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1} className="mt-16">
          <p className="text-13 text-label font-semibold uppercase tracking-widest text-night/50">
            Also recognized by
          </p>
          <ul className="mt-6 grid md:grid-cols-2 gap-x-12 border-t border-brave-primary/10">
            {moreAwards.map((a) => (
              <li
                key={a.title}
                className="flex items-center gap-5 py-5 border-b border-brave-primary/10"
              >
                <div className="w-16 shrink-0 flex items-center justify-center">
                  <AwardMark org={a.org} className="max-h-9 max-w-full" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="font-semibold leading-[1.3]">
                    {a.title} <span className="text-night/60 font-medium">· {a.result}</span>
                  </p>
                  <p className="mt-1 text-13 text-label font-semibold uppercase tracking-wider text-brave-primary/70">
                    {a.meta}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.1} className="mt-16">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 rounded-2xl md:rounded-3xl bg-brave-primary/5 p-8 md:p-10">
            <p className="text-20 md:text-25 font-semibold leading-[1.3] max-w-xl">
              Help us bring DIDI to more classrooms.
            </p>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
              <a
                href={GOFUNDME_URL}
                {...EXTERNAL_LINK_PROPS}
                className="inline-flex px-9 py-4 bg-brave-primary text-cloud-light font-semibold rounded-full hover:bg-brave-extra shadow-lg shadow-brave-primary/20 transition-all"
              >
                Donate now
              </a>
              <a
                href="#help"
                className="text-16 font-semibold text-brave-primary underline decoration-brave-primary/30 hover:decoration-current transition-colors"
              >
                Other ways to help
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
