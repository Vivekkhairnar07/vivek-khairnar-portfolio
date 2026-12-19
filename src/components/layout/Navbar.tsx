import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, m, useReducedMotion } from 'framer-motion'
import { HiBars3, HiXMark } from 'react-icons/hi2'
import { Container } from './Container'

const navigationItems = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
]

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const shouldReduceMotion = useReducedMotion()
  const menuButtonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!isMenuOpen) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = isMenuOpen ? 'hidden' : ''
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsMenuOpen(false)
        menuButtonRef.current?.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [isMenuOpen])

  const closeMenu = () => setIsMenuOpen(false)

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/5 bg-background/85 backdrop-blur-xl">
      <Container>
        <nav
          className="flex h-[72px] items-center justify-between"
          aria-label="Primary navigation"
        >
          <a
            href="#home"
            className="group flex items-center gap-3 rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            aria-label="Go to homepage"
          >
            <span className="flex size-10 items-center justify-center rounded-lg border border-accent/30 bg-accent/10 font-mono text-sm font-bold text-accent transition group-hover:border-accent/60">
              VK
            </span>
            <span className="hidden text-sm font-semibold text-text-primary sm:block">
              Vivek Khairnar
            </span>
          </a>

          <div className="hidden items-center gap-7 lg:flex">
            {navigationItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-text-secondary transition hover:text-text-primary"
              >
                {item.label}
              </a>
            ))}
          </div>

          <a
            href="#contact"
            className="hidden min-h-11 items-center justify-center rounded-lg bg-accent px-5 text-sm font-semibold text-background transition hover:-translate-y-0.5 hover:bg-accent-hover sm:flex"
          >
            Let's talk
          </a>

          <button
            ref={menuButtonRef}
            type="button"
            className="flex size-11 items-center justify-center rounded-lg border border-border text-text-primary transition hover:border-accent/50 hover:text-accent lg:hidden"
            aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setIsMenuOpen((current) => !current)}
          >
            {isMenuOpen ? (
              <HiXMark className="size-5" aria-hidden="true" />
            ) : (
              <HiBars3 className="size-5" aria-hidden="true" />
            )}
          </button>
        </nav>
      </Container>

      <AnimatePresence>
        {isMenuOpen ? (
          <m.div
            id="mobile-navigation"
            initial={shouldReduceMotion ? false : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.18 }}
            className="border-t border-border bg-background lg:hidden"
          >
            <Container className="flex min-h-[calc(100vh-72px)] flex-col justify-center py-8">
              <div className="flex flex-col">
                {navigationItems.map((item, index) => (
                  <m.a
                    key={item.href}
                    href={item.href}
                    initial={shouldReduceMotion ? false : { opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: shouldReduceMotion ? 0 : 0.18,
                      delay: shouldReduceMotion ? 0 : index * 0.03,
                    }}
                    onClick={closeMenu}
                    className="border-b border-border py-5 text-2xl font-semibold text-text-primary transition hover:text-accent"
                  >
                    {item.label}
                  </m.a>
                ))}
              </div>
              <a
                href="#contact"
                onClick={closeMenu}
                className="mt-8 flex min-h-12 items-center justify-center rounded-lg bg-accent px-5 text-sm font-semibold text-background"
              >
                Let's talk
              </a>
            </Container>
          </m.div>
        ) : null}
      </AnimatePresence>
    </header>
  )
}
