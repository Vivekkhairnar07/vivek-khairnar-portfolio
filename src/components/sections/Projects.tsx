import { useState } from 'react'
import { m, useReducedMotion } from 'framer-motion'
import { FiExternalLink, FiGithub, FiImage } from 'react-icons/fi'
import { HiArrowRight } from 'react-icons/hi2'
import { Container } from '../layout/Container'
import { SectionHeading } from '../ui/SectionHeading'
import { projects } from '../../data/projects'

const categories = ['All', ...new Set(projects.map((project) => project.category))]

export function Projects() {
  const [activeCategory, setActiveCategory] = useState('All')
  const shouldReduceMotion = useReducedMotion()
  const visibleProjects =
    activeCategory === 'All'
      ? projects
      : projects.filter((project) => project.category === activeCategory)

  return (
    <section
      id="projects"
      className="scroll-mt-24 py-24 sm:py-28"
      aria-labelledby="projects-heading"
    >
      <Container>
        <m.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
        >
          <SectionHeading
            id="projects-heading"
            eyebrow="Selected work"
            title="Projects"
            description="A selection of projects will appear here as details become available."
          />
        </m.div>

        <div
          className="mt-8 flex flex-wrap gap-2"
          role="group"
          aria-label="Filter projects by category"
        >
          {categories.map((category) => {
            const isActive = category === activeCategory

            return (
              <button
                key={category}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveCategory(category)}
                className={`min-h-10 rounded-full border px-4 text-sm font-medium transition ${
                  isActive
                    ? 'border-accent bg-accent text-background'
                    : 'border-border bg-surface text-text-secondary hover:border-accent/50 hover:text-text-primary'
                }`}
              >
                {category}
              </button>
            )
          })}
        </div>

        {visibleProjects.length > 0 ? (
          <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {visibleProjects.map((project, index) => (
              <m.article
                key={project.id}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                whileHover={shouldReduceMotion ? undefined : { y: -5 }}
                className="group overflow-hidden rounded-2xl border border-border bg-surface transition-colors duration-200 hover:border-accent/40"
              >
                <div className="relative flex aspect-[16/10] items-center justify-center overflow-hidden border-b border-border bg-gradient-to-br from-surface-elevated via-surface to-accent/[0.06]">
                  {project.image ? (
                    <img
                      src={project.image}
                      alt={`${project.title} screenshot`}
                      loading="lazy"
                      decoding="async"
                      fetchPriority="low"
                      className="size-full object-cover transition duration-500 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="flex flex-col items-center gap-3 text-center">
                      <span className="flex size-14 items-center justify-center rounded-2xl border border-accent/20 bg-accent/10 text-accent">
                        <FiImage className="size-6" aria-hidden="true" />
                      </span>
                      <span className="font-mono text-xs text-text-muted">
                        Project screenshot not provided
                      </span>
                    </div>
                  )}
                  {project.isPlaceholder ? (
                    <span className="absolute right-4 top-4 rounded-full border border-accent/20 bg-background/85 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-accent backdrop-blur">
                      Placeholder
                    </span>
                  ) : null}
                </div>

                <div className="p-5 sm:p-6">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-accent">
                        {project.category}
                      </p>
                      <h3 className="mt-2 font-display text-xl font-semibold text-text-primary">
                        {project.title}
                      </h3>
                    </div>
                    <HiArrowRight
                      className="mt-1 size-5 shrink-0 text-text-muted transition group-hover:translate-x-1 group-hover:text-accent"
                      aria-hidden="true"
                    />
                  </div>

                  <p className="mt-4 min-h-12 text-sm leading-6 text-text-secondary">
                    {project.description}
                  </p>

                  <div className="mt-5">
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-text-muted">
                      Technologies
                    </h4>
                    {project.stack.length > 0 ? (
                      <ul className="mt-3 flex flex-wrap gap-2">
                        {project.stack.map((technology) => (
                          <li
                            key={technology}
                            className="rounded-full border border-border bg-background/60 px-3 py-1.5 text-xs text-text-secondary"
                          >
                            {technology}
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="mt-2 text-sm text-text-muted">
                        Technologies not provided yet.
                      </p>
                    )}
                  </div>

                  <div className="mt-5">
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-text-muted">
                      Key features
                    </h4>
                    {project.keyFeatures.length > 0 ? (
                      <ul className="mt-2 space-y-1.5">
                        {project.keyFeatures.map((feature) => (
                          <li
                            key={feature}
                            className="flex gap-2 text-sm text-text-secondary"
                          >
                            <span className="text-accent" aria-hidden="true">
                              •
                            </span>
                            {feature}
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="mt-2 text-sm text-text-muted">
                        Key features not provided yet.
                      </p>
                    )}
                  </div>

                  <div className="mt-6 flex flex-wrap gap-3 border-t border-border pt-5">
                    {project.sourceUrl ? (
                      <a
                        href={project.sourceUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-border px-3 text-xs font-semibold text-text-primary transition hover:border-accent/50 hover:text-accent"
                      >
                        <FiGithub aria-hidden="true" />
                        GitHub
                      </a>
                    ) : (
                      <span className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-border/70 px-3 text-xs text-text-muted">
                        <FiGithub aria-hidden="true" />
                        Repository link not provided
                      </span>
                    )}
                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-border px-3 text-xs font-semibold text-text-primary transition hover:border-accent/50 hover:text-accent"
                      >
                        <FiExternalLink aria-hidden="true" />
                        Live demo
                      </a>
                    ) : (
                      <span className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-border/70 px-3 text-xs text-text-muted">
                        <FiExternalLink aria-hidden="true" />
                        Demo link not provided
                      </span>
                    )}
                  </div>
                </div>
              </m.article>
            ))}
          </div>
        ) : (
          <p className="mt-8 rounded-2xl border border-border bg-surface p-8 text-center text-text-secondary">
            No projects found in this category.
          </p>
        )}
      </Container>
    </section>
  )
}
