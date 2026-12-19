import { m, useReducedMotion } from 'framer-motion'
import { HiAcademicCap } from 'react-icons/hi2'
import { Container } from '../layout/Container'
import { SectionHeading } from '../ui/SectionHeading'
import { education } from '../../data/education'

export function Education() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <section id="education" className="scroll-mt-24 py-24 sm:py-28">
      <Container>
        <m.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
        >
          <SectionHeading
            eyebrow="Learning"
            title="Education"
            description="Academic and course details will be added when provided."
          />
        </m.div>

        <div className="relative mt-12 space-y-6 before:absolute before:bottom-8 before:left-[19px] before:top-8 before:w-px before:bg-border sm:ml-2">
          {education.length ? (
            education.map((item, index) => (
              <m.article
                key={item.id}
                initial={shouldReduceMotion ? false : { opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="relative pl-12"
              >
                <span className="absolute left-0 top-6 z-10 flex size-10 items-center justify-center rounded-full border border-accent/30 bg-background text-accent">
                  <HiAcademicCap className="size-5" aria-hidden="true" />
                </span>
                <div className="rounded-2xl border border-border bg-surface p-5 sm:p-7">
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      {item.course ? (
                        <h3 className="font-display text-xl font-semibold text-text-primary">
                          {item.course}
                        </h3>
                      ) : null}
                      {item.institution ? (
                        <p className="mt-1 text-sm font-medium text-accent">
                          {item.institution}
                        </p>
                      ) : null}
                    </div>
                    {item.graduationYear ? (
                      <span className="w-fit rounded-full border border-border px-3 py-1 font-mono text-xs text-text-secondary">
                        {item.graduationYear}
                      </span>
                    ) : null}
                  </div>

                  {item.relevantCoursework?.length ? (
                    <div className="mt-5 border-t border-border pt-4">
                      <h4 className="text-xs font-semibold uppercase tracking-wider text-text-muted">
                        Relevant coursework
                      </h4>
                      <ul className="mt-3 flex flex-wrap gap-2">
                        {item.relevantCoursework.map((coursework) => (
                          <li
                            key={coursework}
                            className="rounded-full border border-border bg-background/60 px-3 py-1.5 text-xs text-text-secondary"
                          >
                            {coursework}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ) : null}
                </div>
              </m.article>
            ))
          ) : (
            <m.div
              initial={shouldReduceMotion ? false : { opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5 }}
              className="relative pl-12"
            >
              <span className="absolute left-0 top-6 z-10 flex size-10 items-center justify-center rounded-full border border-accent/30 bg-background text-accent">
                <HiAcademicCap className="size-5" aria-hidden="true" />
              </span>
              <div className="rounded-2xl border border-border bg-surface p-5 text-sm text-text-muted sm:p-7">
                Education details not provided yet.
              </div>
            </m.div>
          )}
        </div>
      </Container>
    </section>
  )
}
