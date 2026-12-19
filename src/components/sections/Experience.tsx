import { m, useReducedMotion } from 'framer-motion'
import { HiBriefcase, HiMapPin } from 'react-icons/hi2'
import { Container } from '../layout/Container'
import { SectionHeading } from '../ui/SectionHeading'
import { experience } from '../../data/experience'

function getDuration(startDate?: string, endDate?: string) {
  if (!startDate && !endDate) return null
  if (startDate && endDate) return `${startDate} — ${endDate}`
  if (startDate) return `${startDate} — Present`
  return endDate
}

export function Experience() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <section
      id="experience"
      className="scroll-mt-24 border-y border-border/70 bg-surface/40 py-24 sm:py-28"
    >
      <Container>
        <m.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
        >
          <SectionHeading
            eyebrow="Professional journey"
            title="Experience"
            description="My current role and professional experience."
          />
        </m.div>

        <div className="relative mt-12 space-y-6 before:absolute before:bottom-8 before:left-[19px] before:top-8 before:w-px before:bg-border sm:ml-2">
          {experience.map((item, index) => {
            const duration = getDuration(item.startDate, item.endDate)

            return (
              <m.article
                key={item.id}
                initial={shouldReduceMotion ? false : { opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="relative pl-12"
              >
                <span className="absolute left-0 top-6 z-10 flex size-10 items-center justify-center rounded-full border border-accent/30 bg-background text-accent shadow-[0_0_20px_rgba(249,115,22,.12)]">
                  <HiBriefcase className="size-4" aria-hidden="true" />
                </span>
                <div className="rounded-2xl border border-border bg-surface p-5 transition-colors duration-200 hover:border-accent/35 sm:p-7">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <h3 className="font-display text-xl font-semibold text-text-primary">
                        {item.role}
                      </h3>
                      {item.organization ? (
                        <p className="mt-1 text-sm font-medium text-accent">
                          {item.organization}
                        </p>
                      ) : null}
                    </div>
                    <span className="w-fit rounded-full border border-success/20 bg-success/[0.07] px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-success">
                      Current role
                    </span>
                  </div>

                  {duration || item.location ? (
                    <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm text-text-muted">
                      {duration ? <span>{duration}</span> : null}
                      {item.location ? (
                        <span className="inline-flex items-center gap-1.5">
                          <HiMapPin className="size-4" aria-hidden="true" />
                          {item.location}
                        </span>
                      ) : null}
                    </div>
                  ) : null}

                  {item.responsibilities?.length ? (
                    <div className="mt-6">
                      <h4 className="text-xs font-semibold uppercase tracking-wider text-text-muted">
                        Responsibilities
                      </h4>
                      <ul className="mt-3 space-y-2">
                        {item.responsibilities.map((responsibility) => (
                          <li
                            key={responsibility}
                            className="flex gap-3 text-sm leading-6 text-text-secondary"
                          >
                            <span className="text-accent" aria-hidden="true">
                              •
                            </span>
                            {responsibility}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ) : null}

                  {item.achievements?.length ? (
                    <div className="mt-6 border-t border-border pt-5">
                      <h4 className="text-xs font-semibold uppercase tracking-wider text-text-muted">
                        Achievements
                      </h4>
                      <ul className="mt-3 space-y-2">
                        {item.achievements.map((achievement) => (
                          <li
                            key={achievement}
                            className="flex gap-3 text-sm leading-6 text-text-secondary"
                          >
                            <span className="text-accent" aria-hidden="true">
                              •
                            </span>
                            {achievement}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ) : null}

                  {!item.responsibilities?.length && !item.achievements?.length ? (
                    <p className="mt-5 border-t border-border pt-4 text-sm text-text-muted">
                      Responsibilities and achievements have not been provided yet.
                    </p>
                  ) : null}
                </div>
              </m.article>
            )
          })}
        </div>
      </Container>
    </section>
  )
}
