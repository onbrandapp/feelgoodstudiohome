import { metric } from '@vercel/functions'
import { PROJECT_META_BY_SLUG } from '../src/data/projectMeta.js'

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function replaceTag(html: string, pattern: RegExp, replacement: string): string {
  return pattern.test(html) ? html.replace(pattern, replacement) : html
}

export async function GET(request: Request): Promise<Response> {
  const startedAt = performance.now()
  let outcome = 'error'
  let slugTag = 'unknown'

  try {
    const url = new URL(request.url)
    const slug = (url.searchParams.get('slug') || '').trim().toLowerCase()
    const project = PROJECT_META_BY_SLUG[slug]

    const indexResponse = await fetch(new URL('/index.html', request.url))
    if (!indexResponse.ok) {
      outcome = 'error'
      metric('project_meta.served', 1, { outcome, project: slugTag })
      return new Response('Unable to load application shell', { status: 502 })
    }

    let html = await indexResponse.text()

    if (!project) {
      outcome = 'not_found'
      metric('project_meta.served', 1, { outcome, project: slugTag })
      return new Response(html, {
        status: 200,
        headers: {
          'Content-Type': 'text/html; charset=utf-8',
          'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=3600',
        },
      })
    }

    slugTag = project.slug
    outcome = 'matched'

    const pageUrl = `${url.origin}/projects/${project.slug}`
    const ogImageUrl = `${url.origin}/api/og?project=${encodeURIComponent(project.slug)}`
    const pageTitle = escapeHtml(`${project.title} — FeelGood Studio`)
    const pageDesc = escapeHtml(project.tagline)
    const imageAlt = escapeHtml(`${project.title} — ${project.discipline} by FeelGood Studio`)

    html = replaceTag(html, /<title>[\s\S]*?<\/title>/i, `<title>${pageTitle}</title>`)
    html = replaceTag(
      html,
      /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="description" content="${pageDesc}" />`,
    )
    html = replaceTag(
      html,
      /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i,
      `<link rel="canonical" href="${escapeHtml(pageUrl)}" />`,
    )
    html = replaceTag(
      html,
      /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:title" content="${pageTitle}" />`,
    )
    html = replaceTag(
      html,
      /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:description" content="${pageDesc}" />`,
    )
    html = replaceTag(
      html,
      /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:url" content="${escapeHtml(pageUrl)}" />`,
    )
    html = replaceTag(
      html,
      /<meta\s+property="og:image"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:image" content="${escapeHtml(ogImageUrl)}" />`,
    )
    html = replaceTag(
      html,
      /<meta\s+property="og:image:alt"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:image:alt" content="${imageAlt}" />`,
    )
    html = replaceTag(
      html,
      /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="twitter:title" content="${pageTitle}" />`,
    )
    html = replaceTag(
      html,
      /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="twitter:description" content="${pageDesc}" />`,
    )
    html = replaceTag(
      html,
      /<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="twitter:image" content="${escapeHtml(ogImageUrl)}" />`,
    )
    html = replaceTag(
      html,
      /<meta\s+name="twitter:image:alt"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="twitter:image:alt" content="${imageAlt}" />`,
    )

    metric('project_meta.served', 1, { outcome, project: slugTag })
    return new Response(html, {
      status: 200,
      headers: {
        'Content-Type': 'text/html; charset=utf-8',
        'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
      },
    })
  } catch (error) {
    console.error('Project metadata rewrite failed', error)
    outcome = 'error'
    metric('project_meta.served', 1, { outcome, project: slugTag })
    return new Response('Internal server error', { status: 500 })
  } finally {
    metric('project_meta.duration_ms', performance.now() - startedAt, { outcome })
  }
}
