import fs from 'node:fs/promises'
import path from 'node:path'
import { metric } from '@vercel/functions'
import { ImageResponse } from '@vercel/og'
import { PROJECT_META_BY_SLUG } from '../src/data/projectMeta'

const WIDTH = 1200
const HEIGHT = 630

async function loadEmblemDataUri(origin: string, emblemPath: string): Promise<string | null> {
  try {
    const response = await fetch(`${origin}${emblemPath}`)
    if (response.ok) {
      const contentType = response.headers.get('content-type') || 'image/png'
      const bytes = Buffer.from(await response.arrayBuffer())
      return `data:${contentType};base64,${bytes.toString('base64')}`
    }
  } catch {
    // fall back to local filesystem in dev/smoke tests
  }

  try {
    const localPath = path.join(process.cwd(), 'public', emblemPath.replace(/^\//, ''))
    const bytes = await fs.readFile(localPath)
    return `data:image/png;base64,${bytes.toString('base64')}`
  } catch {
    return null
  }
}

async function fetchFontWithTimeout(url: string, timeoutMs = 2500): Promise<ArrayBuffer | null> {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), timeoutMs)
  try {
    const cssRes = await fetch(url, {
      signal: controller.signal,
      headers: {
        // Request legacy TTF format compatible with Satori
        'User-Agent': 'Mozilla/5.0 (compatible; MSIE 9.0; Windows NT 6.1; Trident/5.0)',
      },
    })
    if (!cssRes.ok) return null
    const css = await cssRes.text()
    const match = css.match(/src:\s*url\(([^)]+)\)\s*format\('truetype'\)/)
    if (!match?.[1]) return null
    const fontRes = await fetch(match[1], { signal: controller.signal })
    if (!fontRes.ok) return null
    return await fontRes.arrayBuffer()
  } catch {
    return null
  } finally {
    clearTimeout(timer)
  }
}

export async function GET(request: Request): Promise<Response> {
  const startedAt = performance.now()
  let outcome = 'error'
  let slugTag = 'studio'

  try {
    const url = new URL(request.url)
    const slug = (url.searchParams.get('project') || '').trim().toLowerCase()
    const project = PROJECT_META_BY_SLUG[slug]

    const origin = url.origin
    const [bitterItalic, interRegular, interSemiBold, emblemUri] = await Promise.all([
      fetchFontWithTimeout(
        'https://fonts.googleapis.com/css2?family=Bitter:ital,wght@1,500&display=swap',
      ),
      fetchFontWithTimeout(
        'https://fonts.googleapis.com/css2?family=Inter:wght@400&display=swap',
      ),
      fetchFontWithTimeout(
        'https://fonts.googleapis.com/css2?family=Inter:wght@600&display=swap',
      ),
      loadEmblemDataUri(
        origin,
        project ? project.ogEmblemPath : '/og-emblems/feelgood.png',
      ),
    ])

    const fonts: Array<{
      name: string
      data: ArrayBuffer
      weight: 400 | 500 | 600
      style: 'normal' | 'italic'
    }> = []

    if (bitterItalic) {
      fonts.push({ name: 'Bitter', data: bitterItalic, weight: 500, style: 'italic' })
    }
    if (interRegular) {
      fonts.push({ name: 'Inter', data: interRegular, weight: 400, style: 'normal' })
    }
    if (interSemiBold) {
      fonts.push({ name: 'Inter', data: interSemiBold, weight: 600, style: 'normal' })
    }

    const accentColor = project ? project.accentColor : '#FFEA00'
    const accentTextColor = project ? project.accentTextColor : '#0F1116'
    const title = project ? project.title : 'FeelGood Studio'
    const eyebrow = project
      ? `FEELGOOD STUDIO · ${project.discipline.toUpperCase()} · ${project.year}`
      : 'PORTFOLIO & STUDIO'
    const tagline = project
      ? project.tagline
      : 'A studio that thinks like a director. Minimalist interactive storytelling, 3D worlds, and tactile digital products.'
    const footerPath = project
      ? `feelgoodstudio-hq.vercel.app/projects/${project.slug}`
      : 'feelgoodstudio-hq.vercel.app'

    slugTag = project ? project.slug : 'studio'
    outcome = project ? 'project' : 'default'

    const response = new ImageResponse(
      (
        <div
          style={{
            width: 1200,
            height: 630,
            display: 'flex',
            position: 'relative',
            backgroundColor: '#FFFFFF',
            color: '#0F1116',
            fontFamily: interRegular ? 'Inter, sans-serif' : 'sans-serif',
          }}
        >
          {/* Left accent rail */}
          <div
            style={{
              width: 88,
              height: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              backgroundColor: accentColor,
              color: accentTextColor,
              borderRight: '1px solid #DEDEDE',
            }}
          >
            <div
              style={{
                display: 'flex',
                transform: 'rotate(-90deg)',
                fontSize: 20,
                fontWeight: 600,
                letterSpacing: '0.16em',
                textTransform: 'uppercase',
                whiteSpace: 'nowrap',
              }}
            >
              {project ? project.year : 'FG'}
            </div>
          </div>

          {/* Left artwork cell */}
          <div
            style={{
              width: 380,
              height: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              backgroundColor: '#F9F7F7',
              borderRight: '1px solid #E5E7EB',
              padding: 48,
            }}
          >
            {emblemUri ? (
              <img
                src={emblemUri}
                width={260}
                height={260}
                style={{ objectFit: 'contain' }}
              />
            ) : (
              <div
                style={{
                  display: 'flex',
                  fontSize: 72,
                  fontWeight: 600,
                  color: '#0F1116',
                }}
              >
                FG
              </div>
            )}
          </div>

          {/* Right editorial pane */}
          <div
            style={{
              width: 732,
              height: 630,
              display: 'flex',
              flexDirection: 'column',
              paddingTop: 64,
              paddingLeft: 68,
              paddingRight: 68,
              backgroundColor: '#FFFFFF',
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', width: 596 }}>
              <div
                style={{
                  width: 34,
                  height: 4,
                  backgroundColor: accentColor,
                  marginRight: 14,
                  display: 'flex',
                }}
              />
              <div
                style={{
                  display: 'flex',
                  fontSize: 14,
                  fontWeight: 600,
                  letterSpacing: '0.14em',
                  color: '#525866',
                }}
              >
                {eyebrow}
              </div>
            </div>

            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                width: 596,
                marginTop: 118,
              }}
            >
              <div
                style={{
                  display: 'flex',
                  fontFamily: bitterItalic ? 'Bitter' : undefined,
                  fontStyle: 'italic',
                  fontWeight: 500,
                  fontSize: title.length > 14 ? 58 : 70,
                  lineHeight: 1.05,
                  color: '#0F1116',
                  marginBottom: 20,
                }}
              >
                {title}
              </div>
              <div
                style={{
                  display: 'flex',
                  fontSize: 22,
                  lineHeight: 1.45,
                  color: '#374151',
                  maxWidth: 560,
                }}
              >
                {tagline}
              </div>
            </div>
          </div>

          {/* Footer hairline & canonical path (direct children for Satori reliability) */}
          <div
            style={{
              position: 'absolute',
              left: 536,
              top: 528,
              width: 596,
              height: 1,
              backgroundColor: '#E5E7EB',
              display: 'flex',
            }}
          />
          <div
            style={{
              position: 'absolute',
              left: 536,
              top: 548,
              width: 596,
              display: 'flex',
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
              fontSize: 15,
              letterSpacing: '0.03em',
              color: '#525866',
            }}
          >
            <div style={{ display: 'flex' }}>{footerPath}</div>
            <div
              style={{
                display: 'flex',
                fontFamily: bitterItalic ? 'Bitter' : undefined,
                fontStyle: 'italic',
                fontSize: 19,
                fontWeight: 600,
                color: '#0F1116',
              }}
            >
              FG
            </div>
          </div>
        </div>
      ),
      {
        width: WIDTH,
        height: HEIGHT,
        fonts: fonts.length > 0 ? fonts : undefined,
        headers: {
          'Cache-Control': 'public, max-age=86400, s-maxage=604800, stale-while-revalidate=86400',
        },
      },
    )

    metric('og.generated', 1, { outcome, project: slugTag })
    return response
  } catch (error) {
    console.error('Dynamic OG generation failed', error)
    outcome = 'error'
    metric('og.generated', 1, { outcome, project: slugTag })
    return new Response('Failed to generate social card', { status: 500 })
  } finally {
    metric('og.duration_ms', performance.now() - startedAt, { outcome })
  }
}
