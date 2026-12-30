import { metric } from '@vercel/functions'

const ALLOWED_PROJECT_TYPES = new Set([
  '3D World / WebGL',
  'Interactive Film',
  'Product App',
  'Editorial Flagship',
  'Other',
])

const ALLOWED_TIMELINES = new Set(['1–2 months', '3–6 months', 'Flexible'])

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const MAX_BODY_BYTES = 16_384
const MIN_SUBMIT_DELAY_MS = 1_200

interface InquiryPayload {
  name?: unknown
  email?: unknown
  projectType?: unknown
  timeline?: unknown
  message?: unknown
  website?: unknown
  startedAt?: unknown
}

export async function POST(request: Request): Promise<Response> {
  const requestStartedAt = performance.now()
  let outcome = 'error'
  let projectTypeTag = 'unknown'

  try {
    const contentLengthHeader = request.headers.get('content-length')
    if (contentLengthHeader) {
      const contentLength = Number.parseInt(contentLengthHeader, 10)
      if (Number.isFinite(contentLength) && contentLength > MAX_BODY_BYTES) {
        outcome = 'invalid'
        metric('inquiry.submitted', 1, { outcome, project_type: projectTypeTag })
        return Response.json(
          { ok: false, error: 'Request payload is too large.' },
          { status: 413 },
        )
      }
    }

    const rawBody = await request.text()
    if (Buffer.byteLength(rawBody, 'utf8') > MAX_BODY_BYTES) {
      outcome = 'invalid'
      metric('inquiry.submitted', 1, { outcome, project_type: projectTypeTag })
      return Response.json(
        { ok: false, error: 'Request payload is too large.' },
        { status: 413 },
      )
    }

    let body: InquiryPayload
    try {
      const parsed = JSON.parse(rawBody) as unknown
      if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
        throw new Error('Body must be an object')
      }
      body = parsed as InquiryPayload
    } catch {
      outcome = 'invalid'
      metric('inquiry.submitted', 1, { outcome, project_type: projectTypeTag })
      return Response.json(
        { ok: false, error: 'Invalid JSON request body.' },
        { status: 400 },
      )
    }

    // Honeypot check
    if (typeof body.website === 'string' && body.website.trim().length > 0) {
      outcome = 'spam_blocked'
      metric('inquiry.submitted', 1, { outcome, project_type: projectTypeTag })
      return Response.json({ ok: true, mode: 'sent' })
    }

    // Minimum form interaction time check
    if (
      typeof body.startedAt === 'number' &&
      Number.isFinite(body.startedAt) &&
      Date.now() - body.startedAt < MIN_SUBMIT_DELAY_MS
    ) {
      outcome = 'spam_blocked'
      metric('inquiry.submitted', 1, { outcome, project_type: projectTypeTag })
      return Response.json({ ok: true, mode: 'sent' })
    }

    const name = typeof body.name === 'string' ? body.name.trim() : ''
    const email = typeof body.email === 'string' ? body.email.trim() : ''
    const message = typeof body.message === 'string' ? body.message.trim() : ''
    const projectType =
      typeof body.projectType === 'string' && ALLOWED_PROJECT_TYPES.has(body.projectType)
        ? body.projectType
        : 'Other'
    const timeline =
      typeof body.timeline === 'string' && ALLOWED_TIMELINES.has(body.timeline)
        ? body.timeline
        : 'Flexible'

    projectTypeTag = projectType

    if (name.length < 1 || name.length > 80) {
      outcome = 'invalid'
      metric('inquiry.submitted', 1, { outcome, project_type: projectTypeTag })
      return Response.json(
        { ok: false, error: 'Please enter your name (1–80 characters).' },
        { status: 400 },
      )
    }

    if (email.length > 160 || !EMAIL_PATTERN.test(email)) {
      outcome = 'invalid'
      metric('inquiry.submitted', 1, { outcome, project_type: projectTypeTag })
      return Response.json(
        { ok: false, error: 'Please enter a valid email address.' },
        { status: 400 },
      )
    }

    if (message.length < 10 || message.length > 2500) {
      outcome = 'invalid'
      metric('inquiry.submitted', 1, { outcome, project_type: projectTypeTag })
      return Response.json(
        { ok: false, error: 'Please share a brief description (10–2,500 characters).' },
        { status: 400 },
      )
    }

    const apiKey = process.env.RESEND_API_KEY
    if (!apiKey) {
      outcome = 'unconfigured'
      metric('inquiry.submitted', 1, { outcome, project_type: projectTypeTag })
      return Response.json(
        {
          ok: false,
          code: 'EMAIL_NOT_CONFIGURED',
          error: 'Direct email delivery is not configured yet.',
        },
        { status: 503 },
      )
    }

    const fromEmail = process.env.INQUIRY_FROM_EMAIL || 'FeelGood Studio <onboarding@resend.dev>'
    const toEmail = process.env.INQUIRY_TO_EMAIL || 'feelgoodstudio2026@gmail.com'

    const resendResponse = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: email,
        subject: `[FeelGood Inquiry] ${projectType} — ${name}`,
        text: [
          `New project brief from FeelGood Studio Home`,
          ``,
          `Name: ${name}`,
          `Email: ${email}`,
          `Project Type: ${projectType}`,
          `Timeline: ${timeline}`,
          ``,
          `Brief:`,
          message,
        ].join('\n'),
      }),
    })

    if (!resendResponse.ok) {
      const errorText = await resendResponse.text().catch(() => '')
      console.error('Resend inquiry delivery failed', {
        status: resendResponse.status,
        body: errorText.slice(0, 500),
      })
      outcome = 'error'
      metric('inquiry.submitted', 1, { outcome, project_type: projectTypeTag })
      return Response.json(
        {
          ok: false,
          code: 'DELIVERY_FAILED',
          error: 'Unable to send brief right now. Please try email instead.',
        },
        { status: 502 },
      )
    }

    outcome = 'sent'
    metric('inquiry.submitted', 1, { outcome, project_type: projectTypeTag })
    return Response.json({ ok: true, mode: 'sent' })
  } catch (error) {
    console.error('Resend inquiry delivery failed', error)
    outcome = 'error'
    metric('inquiry.submitted', 1, { outcome, project_type: projectTypeTag })
    return Response.json(
      {
        ok: false,
        code: 'DELIVERY_FAILED',
        error: 'Unable to send brief right now. Please try email instead.',
      },
      { status: 502 },
    )
  } finally {
    metric('inquiry.duration_ms', performance.now() - requestStartedAt, { outcome })
  }
}
