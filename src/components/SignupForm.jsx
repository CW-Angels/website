import { useEffect, useRef } from 'react'
import { ArrowRight } from 'lucide-react'
import { useKitForm } from '../hooks/useKitForm'

export default function SignupForm({
  idPrefix,
  inputRef = null,
  labelText = 'Get the weekly briefing & workshop dates',
  formLabel = 'Weekly AI briefing and workshop signup',
}) {
  const {
    organization,
    roleTitle,
    email,
    phone,
    honeypot,
    errors,
    submitting,
    receipt,
    kitLive,
    updateOrganization,
    updateRoleTitle,
    updateEmail,
    updatePhone,
    setHoneypot,
    reset,
    submit,
  } = useKitForm()

  const localFirstInputRef = useRef(null)
  const receiptHeadingRef = useRef(null)
  const focusInputAfterResetRef = useRef(false)

  function setMergedFirstInputRef(node) {
    localFirstInputRef.current = node
    if (typeof inputRef === 'function') {
      inputRef(node)
    } else if (inputRef && typeof inputRef === 'object') {
      inputRef.current = node
    }
  }

  useEffect(() => {
    if (receipt) {
      receiptHeadingRef.current?.focus({ preventScroll: true })
    } else if (focusInputAfterResetRef.current) {
      focusInputAfterResetRef.current = false
      localFirstInputRef.current?.focus({ preventScroll: true })
    }
  }, [receipt])

  function handleReset() {
    focusInputAfterResetRef.current = true
    reset()
  }

  const orgId = `${idPrefix}-org`
  const orgErrorId = `${idPrefix}-org-error`
  const roleId = `${idPrefix}-role`
  const roleErrorId = `${idPrefix}-role-error`
  const emailId = `${idPrefix}-email`
  const emailErrorId = `${idPrefix}-email-error`
  const phoneId = `${idPrefix}-phone`
  const honeypotId = `${idPrefix}-website`
  const previewId = `${idPrefix}-preview-note`

  if (receipt) {
    return (
      <div
        id={`${idPrefix}-signup-status`}
        role="status"
        className="rounded-[8px] border border-blue-hairline bg-chassis-ivory p-4 text-robot-black"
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
            <p className="mt-1.5 text-[14px] leading-[1.5] text-robot-black/85">
              Preview only: <span className="font-semibold">{receipt.organization}</span> —{' '}
              <span className="font-semibold">{receipt.roleTitle}</span> (
              <span className="font-semibold">{receipt.email}</span>
              {receipt.phone ? ` · ${receipt.phone}` : ''}) was not stored or transmitted. Once
              connected at launch, this form will send the weekly AI briefing and Google Meet
              workshop dates.
            </p>
          </>
        ) : (
          <>
            <p
              ref={receiptHeadingRef}
              tabIndex={-1}
              className="text-[12px] font-semibold uppercase tracking-[0.06em] text-deep-steel focus:outline-none"
            >
              Request sent
            </p>
            <p className="mt-1.5 text-[14px] leading-[1.5] text-robot-black/85">
              Check <span className="font-semibold">{receipt.email}</span> to confirm signup for{' '}
              <span className="font-semibold">{receipt.organization}</span> and receive the weekly
              briefing and Google Meet workshop invites.
            </p>
          </>
        )}
        <button
          type="button"
          onClick={handleReset}
          className="mt-3 cursor-pointer text-[13px] text-deep-steel underline underline-offset-4 hover:text-burnt-rust focus-visible:rounded-[4px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-robot-blue"
        >
          {receipt.mode === 'preview' ? 'Reset preview' : 'Add another email'}
        </button>
      </div>
    )
  }

  return (
    <form
      onSubmit={submit}
      noValidate
      data-kit-form={kitLive ? 'live' : 'preview'}
      aria-label={formLabel}
      className="space-y-3"
    >
      <p className="text-[13px] font-semibold tracking-[0.04em] uppercase text-deep-steel">
        {labelText}
      </p>

      {!kitLive && (
        <p id={previewId} className="text-[13px] leading-[1.45] text-robot-black/80">
          Preview — signups aren&apos;t connected yet. Nothing you enter is sent or saved.
        </p>
      )}

      {/* Hidden anti-spam honeypot field */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor={honeypotId}>Leave this field blank</label>
        <input
          id={honeypotId}
          name="company_website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      <div>
        <label htmlFor={orgId} className="mb-1 block text-[13px] text-robot-black">
          Organization or community project <span className="text-burnt-rust">*</span>
        </label>
        <input
          ref={setMergedFirstInputRef}
          id={orgId}
          name="fields[organization]"
          type="text"
          autoComplete="organization"
          required
          value={organization}
          onChange={(e) => updateOrganization(e.target.value)}
          placeholder="Oakwood Neighborhood Pantry"
          aria-invalid={Boolean(errors.organization)}
          aria-describedby={
            [errors.organization ? orgErrorId : null, !kitLive ? previewId : null]
              .filter(Boolean)
              .join(' ') || undefined
          }
          className="ca-input min-h-[42px] w-full px-3.5 py-2 text-[14px]"
        />
        {errors.organization && (
          <p id={orgErrorId} role="alert" className="mt-1 text-[13px] text-burnt-rust">
            {errors.organization}
          </p>
        )}
      </div>

      <div>
        <label htmlFor={roleId} className="mb-1 block text-[13px] text-robot-black">
          Your title or role in the organization <span className="text-burnt-rust">*</span>
        </label>
        <input
          id={roleId}
          name="fields[role]"
          type="text"
          autoComplete="organization-title"
          required
          value={roleTitle}
          onChange={(e) => updateRoleTitle(e.target.value)}
          placeholder="Executive Director, Coordinator, Founder..."
          aria-invalid={Boolean(errors.roleTitle)}
          aria-describedby={
            [errors.roleTitle ? roleErrorId : null, !kitLive ? previewId : null]
              .filter(Boolean)
              .join(' ') || undefined
          }
          className="ca-input min-h-[42px] w-full px-3.5 py-2 text-[14px]"
        />
        {errors.roleTitle && (
          <p id={roleErrorId} role="alert" className="mt-1 text-[13px] text-burnt-rust">
            {errors.roleTitle}
          </p>
        )}
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <label htmlFor={emailId} className="mb-1 block text-[13px] text-robot-black">
            Email address <span className="text-burnt-rust">*</span>
          </label>
          <input
            id={emailId}
            name="email_address"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(e) => updateEmail(e.target.value)}
            placeholder="you@yourorg.org"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={
              [errors.email ? emailErrorId : null, !kitLive ? previewId : null]
                .filter(Boolean)
                .join(' ') || undefined
            }
            className="ca-input min-h-[42px] w-full px-3.5 py-2 text-[14px]"
          />
          {errors.email && (
            <p id={emailErrorId} role="alert" className="mt-1 text-[13px] text-burnt-rust">
              {errors.email}
            </p>
          )}
        </div>

        <div>
          <label htmlFor={phoneId} className="mb-1 block text-[13px] text-robot-black">
            Phone number <span className="text-robot-black/70">(optional)</span>
          </label>
          <input
            id={phoneId}
            name="fields[phone]"
            type="tel"
            autoComplete="tel"
            value={phone}
            onChange={(e) => updatePhone(e.target.value)}
            placeholder="(555) 555-0199"
            aria-describedby={!kitLive ? previewId : undefined}
            className="ca-input min-h-[42px] w-full px-3.5 py-2 text-[14px]"
          />
        </div>
      </div>

      {errors.submit && (
        <p role="alert" className="text-[13px] text-burnt-rust">
          {errors.submit}
        </p>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="btn-primary inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 px-4 py-2.5 text-[14px] disabled:opacity-60"
      >
        {kitLive
          ? submitting
            ? 'Sending...'
            : 'Get the briefing & invites'
          : 'Preview form'}
        <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
      </button>

      <p className="text-[12px] leading-[1.45] text-robot-black/80">
        For US nonprofits &amp; community projects. One calm weekly email plus free Google Meet
        workshop invites. Unsubscribe anytime.
      </p>
    </form>
  )
}
