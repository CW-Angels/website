import { useEffect, useRef, useState } from 'react'
import { ArrowRight, Wrench } from 'lucide-react'
import { LAUNCH } from '../config/launch'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export default function VolunteerSection() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [link, setLink] = useState('')
  const [focus, setFocus] = useState('Public starter kits (Wanted Modules)')
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)
  const [receipt, setReceipt] = useState(null)

  const nameInputRef = useRef(null)
  const receiptHeadingRef = useRef(null)
  const focusNameAfterResetRef = useRef(false)

  useEffect(() => {
    if (receipt) {
      receiptHeadingRef.current?.focus({ preventScroll: true })
    } else if (focusNameAfterResetRef.current) {
      focusNameAfterResetRef.current = false
      nameInputRef.current?.focus({ preventScroll: true })
    }
  }, [receipt])

  function resetForm() {
    focusNameAfterResetRef.current = true
    setReceipt(null)
    setName('')
    setEmail('')
    setLink('')
    setErrors({})
  }

  async function handleSubmit(e) {
    e.preventDefault()
    const nextErrors = {}
    if (!name.trim()) nextErrors.name = 'Enter your name.'
    const trimmedEmail = email.trim()
    if (!trimmedEmail || !EMAIL_RE.test(trimmedEmail)) {
      nextErrors.email = 'Enter a valid email address.'
    }
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      return
    }
    setErrors({})

    // Preview mode: zero network calls, zero localStorage, zero fake confirmation.
    if (!LAUNCH.volunteerLive) {
      setReceipt({
        mode: 'preview',
        name: name.trim(),
        email: trimmedEmail,
        focus,
      })
      return
    }

    setSubmitting(true)
    try {
      const formData = new FormData()
      formData.append('name', name.trim())
      formData.append('email', trimmedEmail)
      formData.append('portfolio_link', link.trim())
      formData.append('focus', focus)

      const response = await fetch(LAUNCH.volunteerEndpoint, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
        },
        body: formData,
      })
      if (!response.ok) {
        throw new Error('Could not send right now.')
      }
      setReceipt({
        mode: 'live',
        name: name.trim(),
        email: trimmedEmail,
        focus,
      })
    } catch {
      setErrors({ submit: 'Could not send right now. Please try again shortly.' })
    } finally {
      setSubmitting(false)
    }
  }

  const previewNoteId = !LAUNCH.volunteerLive ? 'vol-preview-note' : undefined

  return (
    <section
      id="volunteer"
      data-print-hide="true"
      className="scroll-mt-[108px] border-b border-blue-hairline py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-blue-hairline pb-4">
          <p className="text-[12px] tracking-[0.08em] uppercase text-deep-steel">
            05 · Build · Tech Volunteers
          </p>
          <p className="text-[12px] tracking-[0.08em] uppercase text-deep-steel">
            FOR AI BUILDERS &amp; CREATORS · REMOTE US
          </p>
        </div>

        <div className="mt-10 grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="border-l-4 border-robot-black pl-5 lg:col-span-5">
            <div className="inline-flex items-center gap-2 text-[12px] tracking-[0.07em] uppercase text-deep-steel">
              <Wrench className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Help nonprofits clear real bottlenecks</span>
            </div>
            <h2 className="mt-3 text-[32px] leading-[1.08] font-semibold tracking-[-0.03em] text-deep-iron sm:text-[40px]">
              Build free starter kits—or lend a hand to a lean nonprofit.
            </h2>
            <p className="mt-4 text-[16px] leading-[1.58] text-robot-black/85">
              If you build AI workflows, small helper teams, or plain-English tools—or create videos
              explaining how they work—there are two flexible ways to pitch in on your own schedule:
            </p>
            <ul className="mt-3 space-y-2 text-[15px] leading-[1.55] text-robot-black/85">
              <li>
                <strong className="text-deep-iron">Wanted Modules (coming soon):</strong> Pick a
                requested nonprofit pain point, build a free public starter kit, and film a
                walkthrough for your audience.
              </li>
              <li>
                <strong className="text-deep-iron">Direct matching:</strong> Voluntarily connect
                with a nonprofit that needs a hand—how far you take it and any publicity or
                anonymity terms are completely up to the two of you.
              </li>
            </ul>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-[12px] border border-blue-hairline bg-blue-wash p-6 sm:p-8">
              {receipt ? (
                <div
                  role="status"
                  className="rounded-[8px] border border-blue-hairline bg-chassis-ivory p-5 text-robot-black"
                >
                  {receipt.mode === 'preview' ? (
                    <>
                      <p
                        ref={receiptHeadingRef}
                        tabIndex={-1}
                        className="text-[12px] font-semibold uppercase tracking-[0.06em] text-deep-steel focus:outline-none"
                      >
                        Preview receipt · Nothing sent or saved
                      </p>
                      <h3 className="mt-2 text-[18px] font-semibold text-deep-iron">
                        Form preview checked for {receipt.name}
                      </h3>
                      <p className="mt-1.5 text-[14px] leading-[1.55] text-robot-black/85">
                        Preview only: nothing was saved or transmitted for{' '}
                        <span className="font-semibold">{receipt.email}</span> ({receipt.focus}).
                        Once the live volunteer intake endpoint launches, submitting here will
                        deliver your details to the Clockwork Angels team.
                      </p>
                    </>
                  ) : (
                    <>
                      <p
                        ref={receiptHeadingRef}
                        tabIndex={-1}
                        className="text-[12px] font-semibold uppercase tracking-[0.06em] text-deep-steel focus:outline-none"
                      >
                        Received
                      </p>
                      <h3 className="mt-2 text-[18px] font-semibold text-deep-iron">
                        Thank you for offering to help, {receipt.name}
                      </h3>
                      <p className="mt-1.5 text-[14px] leading-[1.55] text-robot-black/85">
                        We received your volunteer note for{' '}
                        <span className="font-semibold">{receipt.focus}</span> under{' '}
                        <span className="font-semibold">{receipt.email}</span>.
                      </p>
                    </>
                  )}
                  <button
                    type="button"
                    onClick={resetForm}
                    className="mt-4 cursor-pointer text-[13px] text-deep-steel underline underline-offset-4 hover:text-burnt-rust focus-visible:rounded-[4px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-robot-blue"
                  >
                    {receipt.mode === 'preview' ? 'Reset preview' : 'Submit another note'}
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  data-volunteer-form={LAUNCH.volunteerLive ? 'live' : 'preview'}
                  aria-label="Tech volunteer intake form"
                >
                  {!LAUNCH.volunteerLive && (
                    <p
                      id="vol-preview-note"
                      className="mb-4 rounded-[6px] border border-blue-hairline bg-chassis-ivory px-3.5 py-2.5 text-[13px] text-robot-black/85"
                    >
                      Preview — volunteer intake isn&apos;t connected yet. Nothing you enter is
                      sent or saved.
                    </p>
                  )}

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="vol-name" className="mb-1.5 block text-[14px] text-robot-black">
                        Your name <span className="text-burnt-rust">*</span>
                      </label>
                      <input
                        ref={nameInputRef}
                        id="vol-name"
                        type="text"
                        autoComplete="name"
                        required
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value)
                          if (errors.name) setErrors((p) => ({ ...p, name: undefined }))
                        }}
                        placeholder="Jordan Taylor"
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={
                          [errors.name ? 'vol-name-error' : null, previewNoteId]
                            .filter(Boolean)
                            .join(' ') || undefined
                        }
                        className="ca-input min-h-[44px] w-full px-3.5 py-2.5 text-[15px]"
                      />
                      {errors.name && (
                        <p id="vol-name-error" role="alert" className="mt-1.5 text-[13px] text-burnt-rust">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="vol-email" className="mb-1.5 block text-[14px] text-robot-black">
                        Email address <span className="text-burnt-rust">*</span>
                      </label>
                      <input
                        id="vol-email"
                        type="email"
                        autoComplete="email"
                        required
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value)
                          if (errors.email) setErrors((p) => ({ ...p, email: undefined }))
                        }}
                        placeholder="you@domain.com"
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={
                          [errors.email ? 'vol-email-error' : null, previewNoteId]
                            .filter(Boolean)
                            .join(' ') || undefined
                        }
                        className="ca-input min-h-[44px] w-full px-3.5 py-2.5 text-[15px]"
                      />
                      {errors.email && (
                        <p id="vol-email-error" role="alert" className="mt-1.5 text-[13px] text-burnt-rust">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="mt-4 grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="vol-link" className="mb-1.5 block text-[14px] text-robot-black">
                        Channel, portfolio, or GitHub{' '}
                        <span className="text-robot-black/75">(optional)</span>
                      </label>
                      <input
                        id="vol-link"
                        type="url"
                        value={link}
                        onChange={(e) => setLink(e.target.value)}
                        placeholder="https://github.com/..."
                        aria-describedby={previewNoteId}
                        className="ca-input min-h-[44px] w-full px-3.5 py-2.5 text-[15px]"
                      />
                    </div>

                    <div>
                      <label htmlFor="vol-focus" className="mb-1.5 block text-[14px] text-robot-black">
                        Where you can help most
                      </label>
                      <select
                        id="vol-focus"
                        value={focus}
                        onChange={(e) => setFocus(e.target.value)}
                        aria-describedby={previewNoteId}
                        className="ca-input min-h-[44px] w-full px-3.5 py-2.5 text-[15px]"
                      >
                        <option>Public starter kits (Wanted Modules)</option>
                        <option>Small AI helper teams &amp; playbooks</option>
                        <option>Live workshop Q&amp;A</option>
                        <option>Direct nonprofit tech matching</option>
                      </select>
                    </div>
                  </div>

                  {errors.submit && (
                    <p role="alert" className="mt-3 text-[13px] text-burnt-rust">
                      {errors.submit}
                    </p>
                  )}

                  <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="btn-secondary inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 px-5 py-2.5 text-[15px] disabled:opacity-60 sm:w-auto"
                    >
                      {LAUNCH.volunteerLive
                        ? submitting
                          ? 'Sending...'
                          : 'Offer to Volunteer'
                        : 'Try volunteer form (preview)'}
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <span className="text-[13px] text-robot-black/80">
                      Flexible time commitment · Remote US
                    </span>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
