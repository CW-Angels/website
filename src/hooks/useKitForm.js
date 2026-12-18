import { useState } from 'react'
import { LAUNCH } from '../config/launch'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function useKitForm() {
  const [organization, setOrganization] = useState('')
  const [roleTitle, setRoleTitle] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [honeypot, setHoneypot] = useState('')
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)
  const [receipt, setReceipt] = useState(null)

  function updateOrganization(next) {
    setOrganization(next)
    if (errors.organization) setErrors((prev) => ({ ...prev, organization: undefined }))
  }

  function updateRoleTitle(next) {
    setRoleTitle(next)
    if (errors.roleTitle) setErrors((prev) => ({ ...prev, roleTitle: undefined }))
  }

  function updateEmail(next) {
    setEmail(next)
    if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }))
  }

  function updatePhone(next) {
    setPhone(next)
  }

  function reset() {
    setReceipt(null)
    setOrganization('')
    setRoleTitle('')
    setEmail('')
    setPhone('')
    setHoneypot('')
    setErrors({})
  }

  async function submit(e) {
    e.preventDefault()

    // Silently ignore automated bot submissions that fill the hidden honeypot
    if (honeypot.trim()) {
      setReceipt({
        mode: LAUNCH.kitLive ? 'live' : 'preview',
        organization: organization.trim(),
        roleTitle: roleTitle.trim(),
        email: email.trim(),
        phone: phone.trim(),
      })
      return
    }

    const trimmedOrg = organization.trim()
    const trimmedRole = roleTitle.trim()
    const trimmedEmail = email.trim()
    const trimmedPhone = phone.trim()

    const nextErrors = {}
    if (!trimmedOrg) {
      nextErrors.organization = 'Enter your nonprofit or community project name.'
    }
    if (!trimmedRole) {
      nextErrors.roleTitle = 'Enter your title or role in the organization.'
    }
    if (!trimmedEmail || !EMAIL_RE.test(trimmedEmail)) {
      nextErrors.email = 'Enter a valid email address to continue.'
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      return
    }

    setErrors({})

    // Preview mode: zero network calls, zero localStorage, zero fake confirmation.
    if (!LAUNCH.kitLive) {
      setReceipt({
        mode: 'preview',
        organization: trimmedOrg,
        roleTitle: trimmedRole,
        email: trimmedEmail,
        phone: trimmedPhone,
      })
      return
    }

    setSubmitting(true)
    try {
      const formData = new FormData()
      formData.append('email_address', trimmedEmail)
      formData.append('fields[organization]', trimmedOrg)
      formData.append('fields[role]', trimmedRole)
      if (trimmedPhone) {
        formData.append('fields[phone]', trimmedPhone)
      }

      const response = await fetch(LAUNCH.kitFormAction, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
        },
        body: formData,
      })

      if (!response.ok) {
        throw new Error('Could not complete signup right now.')
      }

      setReceipt({
        mode: 'live',
        organization: trimmedOrg,
        roleTitle: trimmedRole,
        email: trimmedEmail,
        phone: trimmedPhone,
      })
    } catch {
      setErrors({ submit: 'We could not send that right now. Please try again in a moment.' })
    } finally {
      setSubmitting(false)
    }
  }

  return {
    organization,
    roleTitle,
    email,
    phone,
    honeypot,
    errors,
    submitting,
    receipt,
    kitLive: LAUNCH.kitLive,
    updateOrganization,
    updateRoleTitle,
    updateEmail,
    updatePhone,
    setHoneypot,
    reset,
    submit,
  }
}
