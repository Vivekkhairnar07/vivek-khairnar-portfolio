import { m, useReducedMotion } from 'framer-motion'
import { HiArrowTrendingUp, HiBriefcase, HiCpuChip, HiSparkles } from 'react-icons/hi2'
import { Container } from '../layout/Container'
import { SectionHeading } from '../ui/SectionHeading'
import { portfolioData } from '../../data/portfolio'

const interestIcons = [HiCpuChip, HiSparkles, HiArrowTrendingUp]

export function About() {
  const shouldReduceMotion = useReducedMotion()
  const { about } = portfolioData

  return (
    <section id="about" className="relative scroll-mt-24 py-24 sm:py-28">
      <Container>
        <m.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
        >
          <SectionHeading eyebrow="A little about me" title="About me" />
        </m.div>

        <div className="mt-12 grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <m.div
            initial={shouldReduceMotion ? false : { opacity: 0, x: -18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="space-y-5"
          >
            <p className="text-lg leading-8 text-text-primary sm:text-xl">
              {about.introduction}
            </p>
            <p className="leading-8 text-text-secondary">{about.journey}</p>
            <div className="rounded-2xl border border-border bg-surface p-5 sm:p-6">
              <div className="flex items-center gap-3">
                <span className="flex size-10 items-center justify-center rounded-xl bg-accent/10 text-accent">
                  <HiBriefcase className="size-5" aria-hidden="true" />
                </span>
                <h3 className="font-display text-base font-semibold text-text-primary">
                  Current role
                </h3>
              </div>
              <p className="mt-4 leading-7 text-text-secondary">{about.currentRole}</p>
            </div>
          </m.div>

          <m.div
            initial={shouldReduceMotion ? false : { opacity: 0, x: 18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.16 }}
            className="flex flex-col gap-5"
          >
            <div className="rounded-2xl border border-border bg-surface p-5 sm:p-6">
              <h3 className="font-display text-base font-semibold text-text-primary">
                Areas I’m interested in
              </h3>
              <ul className="mt-5 grid gap-3 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
                {about.interests.map((interest, index) => {
                  const Icon = interestIcons[index] ?? HiSparkles

                  return (
                    <li
                      key={interest}
                      className="flex items-center gap-3 rounded-xl border border-border/70 bg-background/50 px-3 py-3 text-sm text-text-secondary"
                    >
                      <Icon className="size-4 shrink-0 text-accent" aria-hidden="true" />
                      <span>{interest}</span>
                    </li>
                  )
                })}
              </ul>
            </div>
            <div className="relative overflow-hidden rounded-2xl border border-accent/20 bg-gradient-to-br from-accent/[0.09] to-surface p-5 sm:p-6">
              <div
                aria-hidden="true"
                className="absolute -right-10 -top-10 size-32 rounded-full bg-accent/10 blur-3xl"
              />
              <h3 className="relative font-display text-base font-semibold text-text-primary">
                Where I’m heading
              </h3>
              <p className="relative mt-4 leading-7 text-text-secondary">
                {about.careerGoals}
              </p>
            </div>
          </m.div>
        </div>
      </Container>
    </section>
  )
}
