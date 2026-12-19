import { m, useReducedMotion } from 'framer-motion'
import { FiGithub, FiLinkedin } from 'react-icons/fi'
import { HiArrowRight, HiEnvelope } from 'react-icons/hi2'
import { Container } from '../layout/Container'
import { portfolioData } from '../../data/portfolio'

export function Hero() {
  const profile = portfolioData.profile
  const shouldReduceMotion = useReducedMotion()

  return (
    <section
      id="home"
      className="relative flex min-h-[calc(100svh-72px)] items-center overflow-hidden pt-[72px]"
    >
      <Container className="relative py-20 md:py-28">
        <m.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.5, ease: 'easeOut' }}
          className="max-w-4xl"
        >
          <p className="mb-5 text-sm font-medium text-accent">
            {profile.role}
          </p>
          <h1 className="font-display text-[44px] font-semibold leading-[1.08] tracking-[-0.035em] text-text-primary sm:text-[58px] lg:text-[68px]">
            Hi, I’m <span className="text-accent">{profile.name}.</span>
          </h1>
          <p className="mt-6 max-w-3xl text-base leading-7 text-text-secondary sm:text-lg sm:leading-8">
            I work as a Software Facilitator and I’m building my skills as a Full
            Stack MERN Developer. Right now, I’m working on UI/UX design and
            exploring AI integration and system design.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="#projects"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-accent px-5 text-sm font-semibold text-background transition-colors duration-200 hover:bg-accent-hover"
            >
              View projects
              <HiArrowRight className="size-4" aria-hidden="true" />
            </a>
            {profile.resumeUrl ? (
              <a
                href={profile.resumeUrl}
                download
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-border px-5 text-sm font-semibold text-text-primary transition-colors duration-200 hover:border-accent/50 hover:text-accent"
              >
                Download resume
              </a>
            ) : null}
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-border px-5 text-sm font-semibold text-text-primary transition-colors duration-200 hover:border-accent/50 hover:text-accent"
            >
              <HiEnvelope className="size-4" aria-hidden="true" />
              Email me
            </a>
          </div>

          <div className="mt-8 flex items-center gap-5">
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="flex min-h-10 items-center gap-2 rounded-lg text-sm font-medium text-text-secondary transition-colors hover:text-accent"
              aria-label="Visit Vivek's GitHub profile"
            >
              <FiGithub className="size-4" aria-hidden="true" />
              GitHub
            </a>
            {profile.linkedin ? (
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex min-h-10 items-center gap-2 rounded-lg text-sm font-medium text-text-secondary transition-colors hover:text-accent"
                aria-label="Visit Vivek's LinkedIn profile"
              >
                <FiLinkedin className="size-4" aria-hidden="true" />
                LinkedIn
              </a>
            ) : null}
          </div>

          <div className="mt-12 grid max-w-3xl gap-5 border-y border-border py-5 sm:grid-cols-3 sm:gap-8">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.12em] text-text-muted">
                Current role
              </p>
              <p className="mt-2 text-sm font-medium text-text-primary">
                Software Facilitator
              </p>
            </div>
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.12em] text-text-muted">
                Working on
              </p>
              <p className="mt-2 text-sm font-medium text-text-primary">
                UI/UX design
              </p>
            </div>
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.12em] text-text-muted">
                Interested in
              </p>
              <p className="mt-2 text-sm font-medium text-text-primary">
                AI & system design
              </p>
            </div>
          </div>
        </m.div>
      </Container>
    </section>
  )
}
