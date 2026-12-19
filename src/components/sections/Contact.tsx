import { useRef, useState, type FormEvent } from 'react'
import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi'
import { HiArrowUpRight, HiPaperAirplane } from 'react-icons/hi2'
import { Container } from '../layout/Container'
import { SectionHeading } from '../ui/SectionHeading'
import { portfolioData } from '../../data/portfolio'

type ContactField = 'name' | 'email' | 'subject' | 'message'
type FieldErrors = Partial<Record<ContactField, string>>

const fieldLabels: Record<ContactField, string> = {
  name: 'Name',
  email: 'Email',
  subject: 'Subject',
  message: 'Message',
}

const fieldClassName =
  'mt-2 min-h-12 w-full rounded-lg border border-border bg-background px-4 py-3 text-sm text-text-primary outline-none transition placeholder:text-text-muted focus:border-accent focus:ring-2 focus:ring-accent/20'

export function Contact() {
  const { profile } = portfolioData
  const formRef = useRef<HTMLFormElement>(null)
  const [errors, setErrors] = useState<FieldErrors>({})
  const [status, setStatus] = useState<{
    type: 'error' | 'success'
    message: string
  } | null>(null)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const formData = new FormData(form)
    const values = {
      name: String(formData.get('name') ?? '').trim(),
      email: String(formData.get('email') ?? '').trim(),
      subject: String(formData.get('subject') ?? '').trim(),
      message: String(formData.get('message') ?? '').trim(),
    }

    const nextErrors: FieldErrors = {}
    for (const field of Object.keys(fieldLabels) as ContactField[]) {
      if (!values[field]) nextErrors[field] = `${fieldLabels[field]} is required.`
    }

    if (
      values.email &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)
    ) {
      nextErrors.email = 'Enter a valid email address.'
    }

    setErrors(nextErrors)

    if (Object.keys(nextErrors).length > 0) {
      setStatus({
        type: 'error',
        message: 'Please correct the highlighted fields and try again.',
      })
      requestAnimationFrame(() => {
        formRef.current
          ?.querySelector<HTMLElement>('[aria-invalid="true"]')
          ?.focus()
      })
      return
    }

    const body = [
      `Name: ${values.name}`,
      `Email: ${values.email}`,
      '',
      values.message,
    ].join('\n')
    const mailtoUrl = `mailto:${profile.email}?subject=${encodeURIComponent(values.subject)}&body=${encodeURIComponent(body)}`

    setStatus({
      type: 'success',
      message:
        'Your email draft is ready. Review it in your email app and send it to complete your message.',
    })
    window.location.href = mailtoUrl
  }

  return (
    <section
      id="contact"
      className="scroll-mt-24 border-t border-border/70 py-24 sm:py-28"
    >
      <Container>
        <SectionHeading
          eyebrow="Get in touch"
          title="Let’s work together"
          description="Have a question, an opportunity, or an idea to discuss? Send me a message."
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
          <aside className="rounded-2xl border border-border bg-surface p-6 sm:p-8">
            <h3 className="font-display text-xl font-semibold text-text-primary">
              Contact details
            </h3>
            <p className="mt-3 leading-7 text-text-secondary">
              I’m happy to connect about development, design, or potential
              opportunities.
            </p>

            <a
              href={`mailto:${profile.email}`}
              className="mt-7 flex items-center gap-4 rounded-xl border border-border bg-background/50 p-4 transition hover:border-accent/40"
            >
              <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent">
                <FiMail className="size-5" aria-hidden="true" />
              </span>
              <span className="min-w-0">
                <span className="block text-xs text-text-muted">Email</span>
                <span className="mt-1 block break-all text-sm font-medium text-text-primary">
                  {profile.email}
                </span>
              </span>
              <HiArrowUpRight
                className="ml-auto size-4 shrink-0 text-text-muted"
                aria-hidden="true"
              />
            </a>

            <div className="mt-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-text-muted">
                Find me online
              </p>
              <div className="mt-3 flex flex-wrap gap-3">
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-border px-4 text-sm font-medium text-text-secondary transition hover:border-accent/40 hover:text-accent"
                >
                  <FiGithub className="size-4" aria-hidden="true" />
                  GitHub
                  <HiArrowUpRight className="size-3.5" aria-hidden="true" />
                </a>
                {profile.linkedin ? (
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-border px-4 text-sm font-medium text-text-secondary transition hover:border-accent/40 hover:text-accent"
                  >
                    <FiLinkedin className="size-4" aria-hidden="true" />
                    LinkedIn
                    <HiArrowUpRight className="size-3.5" aria-hidden="true" />
                  </a>
                ) : (
                  <span
                    className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-border/70 px-4 text-sm text-text-muted"
                    title="LinkedIn profile URL has not been provided"
                  >
                    <FiLinkedin className="size-4" aria-hidden="true" />
                    LinkedIn not provided
                  </span>
                )}
              </div>
            </div>
          </aside>

          <form
            ref={formRef}
            onSubmit={handleSubmit}
            noValidate
            className="rounded-2xl border border-border bg-surface p-6 sm:p-8"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              {(['name', 'email', 'subject'] as const).map((field) => (
                <div
                  key={field}
                  className={field === 'subject' ? 'sm:col-span-2' : ''}
                >
                  <label
                    htmlFor={`contact-${field}`}
                    className="text-sm font-medium text-text-primary"
                  >
                    {fieldLabels[field]}
                  </label>
                  <input
                    id={`contact-${field}`}
                    name={field}
                    type={field === 'email' ? 'email' : 'text'}
                    autoComplete={
                      field === 'name'
                        ? 'name'
                        : field === 'email'
                          ? 'email'
                          : 'off'
                    }
                    aria-invalid={Boolean(errors[field])}
                    aria-describedby={errors[field] ? `contact-${field}-error` : undefined}
                    className={`${fieldClassName} ${
                      errors[field] ? 'border-red-400 focus:border-red-400 focus:ring-red-400/20' : ''
                    }`}
                    placeholder={
                      field === 'name'
                        ? 'Your name'
                        : field === 'email'
                          ? 'you@example.com'
                          : 'How can I help?'
                    }
                  />
                  {errors[field] ? (
                    <p
                      id={`contact-${field}-error`}
                      className="mt-2 text-sm text-red-300"
                    >
                      {errors[field]}
                    </p>
                  ) : null}
                </div>
              ))}

              <div className="sm:col-span-2">
                <label
                  htmlFor="contact-message"
                  className="text-sm font-medium text-text-primary"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={
                    errors.message ? 'contact-message-error' : undefined
                  }
                  className={`${fieldClassName} min-h-36 resize-y ${
                    errors.message
                      ? 'border-red-400 focus:border-red-400 focus:ring-red-400/20'
                      : ''
                  }`}
                  placeholder="Write your message..."
                />
                {errors.message ? (
                  <p
                    id="contact-message-error"
                    className="mt-2 text-sm text-red-300"
                  >
                    {errors.message}
                  </p>
                ) : null}
              </div>
            </div>

            {status ? (
              <p
                className={`mt-5 rounded-lg border px-4 py-3 text-sm ${
                  status.type === 'error'
                    ? 'border-red-400/30 bg-red-400/5 text-red-200'
                    : 'border-success/30 bg-success/5 text-success'
                }`}
                role={status.type === 'error' ? 'alert' : 'status'}
                aria-live={status.type === 'error' ? 'assertive' : 'polite'}
              >
                {status.message}
              </p>
            ) : null}

            <button
              type="submit"
              className="mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-accent px-6 text-sm font-semibold text-background transition duration-200 hover:-translate-y-0.5 hover:bg-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:w-auto"
            >
              Prepare email
              <HiPaperAirplane className="size-4" aria-hidden="true" />
            </button>
            <p className="mt-3 text-xs leading-5 text-text-muted">
              This form opens your email app with the message ready to send.
            </p>
          </form>
        </div>
      </Container>
    </section>
  )
}
