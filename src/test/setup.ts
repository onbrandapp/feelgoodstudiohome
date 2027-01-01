import '@testing-library/jest-dom/vitest'
import { cleanup } from '@testing-library/react'
import { afterEach, vi } from 'vitest'

// Configurable media query registry for tests
const mediaQueryOverrides = new Map<string, boolean>()

export function setMatchMediaOverride(query: string, matches: boolean) {
  mediaQueryOverrides.set(query, matches)
}

export function resetMatchMediaOverrides() {
  mediaQueryOverrides.clear()
}

Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: vi.fn((query: string): MediaQueryList => {
    const defaultMatches =
      query === '(min-width: 1024px)' ||
      query === '(hover: hover) and (pointer: fine)' ||
      query === '(pointer: fine)'
    const matches = mediaQueryOverrides.has(query)
      ? Boolean(mediaQueryOverrides.get(query))
      : defaultMatches

    return {
      matches,
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(() => true),
    } as MediaQueryList
  }),
})

// Mock IntersectionObserver for offscreen video pause tests
class MockIntersectionObserver implements IntersectionObserver {
  readonly root: Element | Document | null = null
  readonly rootMargin: string = ''
  readonly thresholds: ReadonlyArray<number> = []
  private callback: IntersectionObserverCallback

  constructor(callback: IntersectionObserverCallback) {
    this.callback = callback
  }

  observe(target: Element) {
    // Default to intersecting so active video slides attempt playback unless reduced motion is set
    this.callback(
      [
        {
          isIntersecting: true,
          intersectionRatio: 1,
          target,
          boundingClientRect: target.getBoundingClientRect(),
          intersectionRect: target.getBoundingClientRect(),
          rootBounds: null,
          time: Date.now(),
        } as IntersectionObserverEntry,
      ],
      this,
    )
  }

  unobserve() {}
  disconnect() {}
  takeRecords(): IntersectionObserverEntry[] {
    return []
  }
}

Object.defineProperty(window, 'IntersectionObserver', {
  writable: true,
  value: MockIntersectionObserver,
})

class MockResizeObserver implements ResizeObserver {
  observe() {}
  unobserve() {}
  disconnect() {}
}

Object.defineProperty(window, 'ResizeObserver', {
  writable: true,
  value: MockResizeObserver,
})

if (typeof window.PointerEvent === 'undefined') {
  class MockPointerEvent extends MouseEvent {
    pointerType: string
    pointerId: number
    constructor(type: string, params: PointerEventInit = {}) {
      super(type, params)
      this.pointerType = params.pointerType ?? 'mouse'
      this.pointerId = params.pointerId ?? 1
    }
  }
  Object.defineProperty(window, 'PointerEvent', {
    writable: true,
    value: MockPointerEvent,
  })
}

Object.defineProperty(window, 'scrollTo', {
  writable: true,
  value: vi.fn(),
})

if (!Element.prototype.scrollIntoView) {
  Element.prototype.scrollIntoView = vi.fn()
}

if (!Element.prototype.scrollTo) {
  Element.prototype.scrollTo = vi.fn()
}

Object.defineProperty(HTMLMediaElement.prototype, 'play', {
  configurable: true,
  writable: true,
  value: vi.fn(() => Promise.resolve()),
})

Object.defineProperty(HTMLMediaElement.prototype, 'pause', {
  configurable: true,
  writable: true,
  value: vi.fn(),
})

vi.mock('@vercel/analytics', () => ({
  track: vi.fn(),
}))

vi.mock('@vercel/analytics/react', () => ({
  Analytics: () => null,
}))

vi.mock('@vercel/speed-insights/react', () => ({
  SpeedInsights: () => null,
}))

afterEach(() => {
  cleanup()
  resetMatchMediaOverrides()
  window.history.replaceState(null, '', '/')
})
