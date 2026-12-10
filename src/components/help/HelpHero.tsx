import { motion } from 'framer-motion'
import heroPhoto from '../../assets/images/how-to-help.jpg'
import { GOFUNDME_URL, EXTERNAL_LINK_PROPS } from '../../constants/links'

const CAPTION = 'Every gift, whether it is a dollar, a device, or a partnership, reaches a real classroom.'

export function HelpHero() {
  return (
    <section className="relative pt-20 pb-10 px-6 overflow-hidden">
      {/* Background gradients with a mask that fades out at the bottom so it seamlessly blends into the next section */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none [mask-image:linear-gradient(to_bottom,black_50%,transparent_100%)]">
        <div className="absolute -top-32 -right-40 size-96 bg-skyward-accent/40 blur-3xl rounded-full animate-float-slow" />
        <div className="absolute -bottom-40 -left-32 size-96 bg-blossom-accent/30 blur-3xl rounded-full animate-float-slow [animation-delay:2s]" />
      </div>
      <div className="relative max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="text-13 text-label font-semibold text-brave-primary uppercase tracking-widest">
            How to Help
          </span>
          <h1 className="mt-4 text-49 md:text-76 font-semibold leading-[1.05] tracking-tight text-night max-w-4xl">
            Turn your support into <span className="text-brave-primary md:whitespace-nowrap">a real classroom.</span>
          </h1>
          <p className="mt-8 text-20 text-night/70 leading-[1.5] font-medium max-w-2xl">{CAPTION}</p>
          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href={GOFUNDME_URL}
              {...EXTERNAL_LINK_PROPS}
              className="px-8 py-4 bg-brave-primary text-cloud-light font-semibold rounded-full hover:bg-brave-extra transition-all"
            >
              Donate now
            </a>
            <a
              href="#ways"
              className="px-8 py-4 bg-cloud-light text-night border border-brave-neutral/40 font-semibold rounded-full hover:border-brave-primary transition-all"
            >
              See ways to help
            </a>
          </div>
        </motion.div>

        <motion.img
          src={heroPhoto}
          alt="Students and teachers cheering outside their school"
          width={1500}
          height={993}
          fetchPriority="high"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
          className="mt-14 md:mt-16 w-full rounded-2xl md:rounded-3xl aspect-[16/9] md:aspect-[21/9] object-cover"
        />
      </div>
    </section>
  )
}
