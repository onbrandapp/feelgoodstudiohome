import { useRef, useState, type FormEvent } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { track } from '@vercel/analytics'
import { ArrowUpRight, Check, ChevronDown, Copy, Mail, Send } from 'lucide-react'
import { EASE_OUT_EXPO } from '../constants/motion'
import { STUDIO_EMAIL } from '../data/gridData'

interface InquiryFormProps {
  onToast: (message: string) => void
}

const PROJECT_TYPES = [
  '3D World / WebGL',
  'Interactive Film',
  'Product App',
  'Editorial Flagship',
  'Other',
] as const

const TIMELINES = ['1–2 months', '3–6 months', 'Flexible'] as const

type SubmitState = 'idle' | 'submitting' | 'sent' | 'fallback' | 'error'

function copyTextFallback(text: string): boolean {
  try {
    const textarea = document.createElement('textarea')
    textarea.value = text
    textarea.setAttribute('readonly', '')
    textarea.style.position = 'fixed'
    textarea.style.top = '-9999px'
    textarea.style.opacity = '0'
    document.body.appendChild(textarea)
    textarea.select()
    const copied = document.execCommand('copy')
    document.body.removeChild(textarea)
    return copied
  } catch {
    return false
  }
}

export function InquiryForm({ onToast }: InquiryFormProps) {
  const [isExpanded, setIsExpanded] = useState(false)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [projectType, setProjectType] = useState<string>(PROJECT_TYPES[0])
  const [timeline, setTimeline] = useState<string>(TIMELINES[2])
  const [message, setMessage] = useState('')
  const [website, setWebsite] = useState('')
  const [submitState, setSubmitState] = useState<SubmitState>('idle')
  const [errorMessage, setErrorMessage] = useState('')

  const startedAtRef = useRef<number>(Date.now())

  const handleToggle = () => {
    setIsExpanded((prev) => {
      const next = !prev
      if (next) {
        startedAtRef.current = Date.now()
      }
      return next
    })
  }

  const handleReset = () => {
    setName('')
    setEmail('')
    setProjectType(PROJECT_TYPES[0])
    setTimeline(TIMELINES[2])
    setMessage('')
    setWebsite('')
    setSubmitState('idle')
    setErrorMessage('')
    startedAtRef.current = Date.now()
  }

  const buildBriefText = () =>
    [
      `To: ${STUDIO_EMAIL}`,
      `Subject: [FeelGood Inquiry] ${projectType} — ${name.trim() || 'New Project'}`,
      ``,
      `Name: ${name.trim()}`,
      `Email: ${email.trim()}`,
      `Project Type: ${projectType}`,
      `Timeline: ${timeline}`,
      ``,
      message.trim(),
    ].join('\n')

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      `[FeelGood Inquiry] ${projectType} — ${name.trim() || 'New Project'}`,
    )
    const body = encodeURIComponent(
      [
        `Name: ${name.trim()}`,
        `Reply Email: ${email.trim()}`,
        `Project Type: ${projectType}`,
        `Timeline: ${timeline}`,
        ``,
        message.trim(),
      ].join('\n'),
    )
    return `mailto:${STUDIO_EMAIL}?subject=${subject}&body=${body}`
  }

  const handleCopyBrief = async () => {
    const text = buildBriefText()
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text)
      } else if (!copyTextFallback(text)) {
        throw new Error('Copy unavailable')
      }
      onToast('Brief & email copied to clipboard')
    } catch {
      if (copyTextFallback(text)) {
        onToast('Brief & email copied to clipboard')
      } else {
        onToast(`Email us at ${STUDIO_EMAIL}`)
      }
    }
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setErrorMessage('')

    const trimmedName = name.trim()
    const trimmedEmail = email.trim()
    const trimmedMessage = message.trim()

    if (!trimmedName) {
      setSubmitState('error')
      setErrorMessage('Please enter your name.')
      return
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setSubmitState('error')
      setErrorMessage('Please enter a valid email address.')
      return
    }
    if (trimmedMessage.length < 10) {
      setSubmitState('error')
      setErrorMessage('Please share at least a short sentence about your project.')
      return
    }

    setSubmitState('submitting')

    try {
      const response = await fetch('/api/inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          projectType,
          timeline,
          message: trimmedMessage,
          website,
          startedAt: startedAtRef.current,
        }),
      })

      if (response.ok) {
        setSubmitState('sent')
        track('inquiry_submitted', { projectType, timeline, mode: 'sent' })
        onToast('Project brief sent')
        return
      }

      const data = (await response.json().catch(() => null)) as {
        code?: string
        error?: string
      } | null

      if (response.status === 503 && data?.code === 'EMAIL_NOT_CONFIGURED') {
        setSubmitState('fallback')
        track('inquiry_submitted', { projectType, timeline, mode: 'fallback' })
        return
      }

      if (response.status === 404) {
        setSubmitState('fallback')
        track('inquiry_submitted', { projectType, timeline, mode: 'fallback' })
        return
      }

      setSubmitState('error')
      setErrorMessage(data?.error || 'Could not send your brief right now. Please try email.')
    } catch {
      setSubmitState('fallback')
      track('inquiry_submitted', { projectType, timeline, mode: 'fallback' })
    }
  }

  return (
    <div className="border border-[#E5E7EB] bg-white">
      <button
        type="button"
        onClick={handleToggle}
        aria-expanded={isExpanded}
        className="w-full px-4 py-3.5 flex items-center justify-between gap-3 text-left cursor-pointer hover:bg-[#F9F7F7] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#00AEFF]"
      >
        <div className="flex items-center gap-2.5 min-w-0">
          <span className="inline-block w-2 h-2 bg-[#FFEA00] shrink-0" aria-hidden="true" />
          <span className="font-sans font-semibold text-[11.5px] uppercase tracking-[0.12em] text-[#0F1116]">
            Start a Project
          </span>
        </div>
        <ChevronDown
          size={15}
          strokeWidth={1.75}
          aria-hidden="true"
          className={`text-[#0F1116]/60 shrink-0 transition-transform duration-200 ${
            isExpanded ? 'rotate-180' : ''
          }`}
        />
      </button>

      <AnimatePresence initial={false}>
        {isExpanded ? (
          <motion.div
            key="inquiry-form-panel"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.24, ease: EASE_OUT_EXPO }}
            className="overflow-hidden border-t border-[#E5E7EB]"
          >
            {submitState === 'sent' ? (
              <div className="p-4 sm:p-5 space-y-3 bg-[#F9F7F7]/60">
                <div className="flex items-start gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-[#0F1116] text-[#FFEA00] flex items-center justify-center shrink-0 mt-0.5">
                    <Check size={12} strokeWidth={2.5} aria-hidden="true" />
                  </span>
                  <div className="space-y-1">
                    <p className="font-serif italic font-medium text-[15px] text-[#0F1116]">
                      Brief sent — we&apos;ll get back to you within 1–2 business days.
                    </p>
                    <p className="font-sans text-[12px] text-[#0F1116]/60">
                      Thanks, {name.trim()}. Your note has been delivered to our studio inbox.
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleReset}
                  className="font-sans text-[11px] font-medium uppercase tracking-[0.1em] text-[#0F1116]/70 hover:text-[#0F1116] underline underline-offset-4 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#00AEFF]"
                >
                  Send another brief
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="p-4 sm:p-5 space-y-4">
                {/* Honeypot field */}
                <input
                  type="text"
                  name="website"
                  value={website}
                  onChange={(event) => setWebsite(event.target.value)}
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  className="sr-only"
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <label className="block space-y-1">
                    <span className="font-sans text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#0F1116]/60">
                      Name
                    </span>
                    <input
                      type="text"
                      name="name"
                      required
                      maxLength={80}
                      value={name}
                      onChange={(event) => setName(event.target.value)}
                      placeholder="Your name"
                      className="w-full px-3 py-2 text-[13.5px] font-sans text-[#0F1116] bg-white border border-[#E5E7EB] placeholder:text-[#0F1116]/35 focus:border-[#0F1116] focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-[#00AEFF]"
                    />
                  </label>

                  <label className="block space-y-1">
                    <span className="font-sans text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#0F1116]/60">
                      Email
                    </span>
                    <input
                      type="email"
                      name="email"
                      required
                      maxLength={160}
                      value={email}
                      onChange={(event) => setEmail(event.target.value)}
                      placeholder="you@studio.com"
                      className="w-full px-3 py-2 text-[13.5px] font-sans text-[#0F1116] bg-white border border-[#E5E7EB] placeholder:text-[#0F1116]/35 focus:border-[#0F1116] focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-[#00AEFF]"
                    />
                  </label>
                </div>

                <fieldset className="space-y-1.5">
                  <legend className="font-sans text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#0F1116]/60">
                    Project Type
                  </legend>
                  <div className="flex flex-wrap gap-1.5">
                    {PROJECT_TYPES.map((type) => {
                      const isSelected = projectType === type
                      return (
                        <button
                          key={type}
                          type="button"
                          onClick={() => setProjectType(type)}
                          aria-pressed={isSelected}
                          style={
                            isSelected
                              ? {
                                  backgroundColor: '#0F1116',
                                  color: '#FFFFFF',
                                  borderColor: '#0F1116',
                                }
                              : undefined
                          }
                          className={`group px-2.5 py-1 text-[11.5px] font-sans border transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#00AEFF] ${
                            isSelected
                              ? 'bg-[#0F1116] text-[#FFFFFF] border-[#0F1116] font-medium'
                              : 'bg-white border-[#E5E7EB] hover:border-[#0F1116]/40'
                          }`}
                        >
                          <span
                            className={
                              isSelected
                                ? 'text-[#FFFFFF]'
                                : 'text-[#0F1116]/75 group-hover:text-[#0F1116]'
                            }
                          >
                            {type}
                          </span>
                        </button>
                      )
                    })}
                  </div>
                </fieldset>

                <fieldset className="space-y-1.5">
                  <legend className="font-sans text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#0F1116]/60">
                    Timeline
                  </legend>
                  <div className="flex flex-wrap gap-1.5">
                    {TIMELINES.map((option) => {
                      const isSelected = timeline === option
                      return (
                        <button
                          key={option}
                          type="button"
                          onClick={() => setTimeline(option)}
                          aria-pressed={isSelected}
                          className={`group px-2.5 py-1 text-[11.5px] font-sans border transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#00AEFF] ${
                            isSelected
                              ? 'bg-[#FFEA00] text-[#0F1116] border-[#0F1116] font-medium'
                              : 'bg-white border-[#E5E7EB] hover:border-[#0F1116]/40'
                          }`}
                        >
                          <span
                            className={
                              isSelected
                                ? 'text-[#0F1116]'
                                : 'text-[#0F1116]/75 group-hover:text-[#0F1116]'
                            }
                          >
                            {option}
                          </span>
                        </button>
                      )
                    })}
                  </div>
                </fieldset>

                <label className="block space-y-1">
                  <span className="font-sans text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#0F1116]/60">
                    Project Brief
                  </span>
                  <textarea
                    name="message"
                    required
                    rows={3}
                    maxLength={2500}
                    value={message}
                    onChange={(event) => setMessage(event.target.value)}
                    placeholder="What are we building, and what should it feel like?"
                    className="w-full px-3 py-2 text-[13.5px] font-sans leading-relaxed text-[#0F1116] bg-white border border-[#E5E7EB] placeholder:text-[#0F1116]/35 resize-y focus:border-[#0F1116] focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-[#00AEFF]"
                  />
                </label>

                {submitState === 'error' && errorMessage ? (
                  <p role="alert" className="text-[12px] font-sans text-[#B91C1C]">
                    {errorMessage}
                  </p>
                ) : null}

                {submitState === 'fallback' ? (
                  <div className="p-3 bg-[#F9F7F7] border border-[#E5E7EB] space-y-2.5">
                    <p className="font-sans text-[12px] leading-relaxed text-[#0F1116]/80">
                      Direct form delivery isn&apos;t connected yet — your brief is ready to send
                      directly or copy below.
                    </p>
                    <div className="flex flex-wrap gap-2">
                      <a
                        href={buildMailtoHref()}
                        style={{ backgroundColor: '#0F1116', color: '#FFFFFF' }}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#0F1116] text-[#FFFFFF] font-sans text-[11.5px] font-medium hover:bg-[#0F1116]/85 transition-colors focus-visible:outline-2 focus-visible:outline-[#00AEFF]"
                      >
                        <Mail size={13} strokeWidth={1.75} color="#FFFFFF" aria-hidden="true" />
                        <span className="text-[#FFFFFF]">Open in Mail App</span>
                        <ArrowUpRight
                          size={12}
                          strokeWidth={1.75}
                          color="#FFFFFF"
                          aria-hidden="true"
                        />
                      </a>
                      <button
                        type="button"
                        onClick={handleCopyBrief}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white border border-[#E5E7EB] text-[#0F1116] font-sans text-[11.5px] font-medium hover:border-[#0F1116] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#00AEFF]"
                      >
                        <Copy size={13} strokeWidth={1.75} aria-hidden="true" />
                        <span>Copy Brief</span>
                      </button>
                    </div>
                  </div>
                ) : null}

                <div className="flex items-center justify-between gap-3 pt-1">
                  <button
                    type="submit"
                    disabled={submitState === 'submitting'}
                    style={{ backgroundColor: '#0F1116', color: '#FFFFFF' }}
                    className="inline-flex items-center gap-2 px-4 py-2 bg-[#0F1116] text-[#FFFFFF] font-serif italic font-medium text-[14px] hover:bg-[#0F1116]/85 disabled:opacity-50 disabled:cursor-not-allowed transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00AEFF]"
                  >
                    <Send size={13} strokeWidth={1.75} color="#FFFFFF" aria-hidden="true" />
                    <span className="text-[#FFFFFF]">
                      {submitState === 'submitting' ? 'Sending…' : 'Send Brief'}
                    </span>
                  </button>
                  <span className="font-sans text-[11px] text-[#0F1116]/45">
                    Replies in 1–2 days
                  </span>
                </div>
              </form>
            )}
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  )
}
