import { m, useReducedMotion } from 'framer-motion'
import type { IconType } from 'react-icons'
import {
  SiCss,
  SiExpress,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiMongodb,
  SiNodedotjs,
  SiReact,
  SiTypescript,
} from 'react-icons/si'
import { FiCode, FiCpu, FiDatabase, FiLayers } from 'react-icons/fi'
import { Container } from '../layout/Container'
import { SectionHeading } from '../ui/SectionHeading'
import { portfolioData } from '../../data/portfolio'

const categoryIcons: Record<string, IconType> = {
  Frontend: FiLayers,
  Backend: FiCode,
  Database: FiDatabase,
  Other: FiCpu,
}

const skillIcons: Record<string, IconType> = {
  HTML: SiHtml5,
  CSS: SiCss,
  JavaScript: SiJavascript,
  TypeScript: SiTypescript,
  React: SiReact,
  'Node.js': SiNodedotjs,
  'Express.js': SiExpress,
  'REST APIs': FiCode,
  MongoDB: SiMongodb,
  Git: SiGit,
  GitHub: SiGithub,
  'AI integration': FiCpu,
  'Problem solving': FiLayers,
}

export function Skills() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <section id="skills" className="scroll-mt-24 border-y border-border/70 bg-surface/40 py-24 sm:py-28">
      <Container>
        <m.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
        >
          <SectionHeading
            eyebrow="Tools of the trade"
            title="Skills & technologies"
            description="Technologies and areas I’m learning and working with across the stack."
          />
        </m.div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {portfolioData.skills.map((group, index) => {
            const CategoryIcon = categoryIcons[group.title] ?? FiLayers

            return (
              <m.article
                key={group.title}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                whileHover={shouldReduceMotion ? undefined : { y: -4 }}
                className="rounded-2xl border border-border bg-surface p-5 transition-colors duration-200 hover:border-accent/40 sm:p-6"
              >
                <div className="flex items-center gap-3">
                  <span className="flex size-10 items-center justify-center rounded-xl border border-accent/20 bg-accent/10 text-accent">
                    <CategoryIcon className="size-5" aria-hidden="true" />
                  </span>
                  <h3 className="font-display text-base font-semibold text-text-primary">
                    {group.title}
                  </h3>
                </div>

                <ul className="mt-6 grid grid-cols-2 gap-3">
                  {group.skills.map((skill) => {
                    const SkillIcon = skillIcons[skill] ?? FiCode

                    return (
                      <li
                        key={skill}
                        className="flex min-h-[72px] flex-col items-center justify-center gap-2 rounded-xl border border-border/70 bg-background/60 px-2 py-3 text-center transition-colors duration-200 hover:border-accent/30"
                      >
                        <SkillIcon
                          className="size-5 text-text-secondary"
                          aria-hidden="true"
                        />
                        <span className="text-xs font-medium leading-4 text-text-secondary">
                          {skill}
                        </span>
                      </li>
                    )
                  })}
                </ul>
              </m.article>
            )
          })}
        </div>
      </Container>
    </section>
  )
}
