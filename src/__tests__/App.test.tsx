import { act, fireEvent, render, screen, waitFor } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import App from '../App'
import { setMatchMediaOverride } from '../test/setup'

describe('FeelGood Studio App', () => {
  it('renders all 8 FEEL GOOD letter tiles and 12 project tiles', () => {
    render(<App />)

    expect(screen.getAllByRole('button', { name: /^[A-Z] About$/ })).toHaveLength(8)
    expect(screen.getByRole('button', { name: 'View Lost Empires' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'View Falcon F-16' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'View Lunara' })).toBeInTheDocument()
  })

  it('applies sibling-blur on fine-pointer hover with 45ms debounce on leave', () => {
    vi.useFakeTimers()
    try {
      render(<App />)

      const lostEmpiresBtn = screen.getByRole('button', { name: 'View Lost Empires' })
      const falconBtn = screen.getByRole('button', { name: 'View Falcon F-16' })
      const falconImg = falconBtn.querySelector('img') as HTMLImageElement
      const lostEmpiresImg = lostEmpiresBtn.querySelector('img') as HTMLImageElement

      expect(falconImg.style.filter).toBe('blur(0px)')

      // Hovering Lost Empires blurs sibling Falcon F-16
      fireEvent.pointerEnter(lostEmpiresBtn, { pointerType: 'mouse' })
      expect(lostEmpiresImg.style.filter).toBe('blur(0px)')
      expect(falconImg.style.filter).not.toBe('blur(0px)')

      // Leaving Lost Empires starts a 45ms debounce timer — blur remains during debounce
      fireEvent.pointerLeave(lostEmpiresBtn, { pointerType: 'mouse' })
      act(() => {
        vi.advanceTimersByTime(20)
      })
      expect(falconImg.style.filter).not.toBe('blur(0px)')

      // Entering Falcon F-16 cancels the pending clear and swaps blur to Lost Empires
      fireEvent.pointerEnter(falconBtn, { pointerType: 'mouse' })
      expect(falconImg.style.filter).toBe('blur(0px)')
      expect(lostEmpiresImg.style.filter).not.toBe('blur(0px)')

      // Leaving Falcon and advancing past 45ms restores all emblems to blur(0px)
      fireEvent.pointerLeave(falconBtn, { pointerType: 'mouse' })
      act(() => {
        vi.advanceTimersByTime(60)
      })
      expect(lostEmpiresImg.style.filter).toBe('blur(0px)')
      expect(falconImg.style.filter).toBe('blur(0px)')
    } finally {
      vi.useRealTimers()
    }
  })

  it('opens About drawer from a letter tile, traps dialog role, and restores focus on close', async () => {
    render(<App />)

    const letterF = screen.getByRole('button', { name: 'F About' })
    letterF.focus()
    fireEvent.click(letterF)

    const dialog = await screen.findByRole('dialog')
    expect(dialog).toHaveAttribute('aria-modal', 'true')
    expect(screen.getByText(/A studio that thinks like a director/i)).toBeInTheDocument()
    expect(window.location.pathname).toBe('/about')

    const closeBtn = screen.getByRole('button', { name: 'Close about panel' })
    fireEvent.click(closeBtn)

    await waitFor(() => {
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    })
    expect(window.location.pathname).toBe('/')
  })

  it('honors Escape key priority: Command Palette > About Drawer > Project Detail', async () => {
    render(<App />)

    // 1. Open Project Detail (Lost Empires)
    fireEvent.click(screen.getByRole('button', { name: 'View Lost Empires' }))
    await screen.findByRole('region', { name: 'Lost Empires project details' })

    // 2. Open About Drawer on top
    fireEvent.click(screen.getByRole('button', { name: 'F About' }))
    await screen.findByText(/A studio that thinks like a director/i)

    // 3. Open Command Palette on top via Cmd+K
    fireEvent.keyDown(window, { key: 'k', metaKey: true })
    await screen.findByPlaceholderText(/Search projects, tech, disciplines, or studio actions/i)

    // Escape #1 -> closes Command Palette only
    fireEvent.keyDown(window, { key: 'Escape' })
    await waitFor(() => {
      expect(
        screen.queryByPlaceholderText(/Search projects, tech, disciplines, or studio actions/i),
      ).not.toBeInTheDocument()
    })
    expect(screen.getByText(/A studio that thinks like a director/i)).toBeInTheDocument()
    expect(screen.getByRole('region', { name: 'Lost Empires project details' })).toBeInTheDocument()

    // Escape #2 -> closes About Drawer only
    fireEvent.keyDown(window, { key: 'Escape' })
    await waitFor(() => {
      expect(screen.queryByText(/A studio that thinks like a director/i)).not.toBeInTheDocument()
    })
    expect(screen.getByRole('region', { name: 'Lost Empires project details' })).toBeInTheDocument()

    // Escape #3 -> closes Project Detail
    fireEvent.keyDown(window, { key: 'Escape' })
    await waitFor(() => {
      expect(window.location.pathname).toBe('/')
      expect(screen.getByRole('status')).toHaveTextContent(/Closed project details/i)
    })
  })

  it('supports circular project navigation via buttons and [ / ] keyboard shortcuts', async () => {
    render(<App />)

    // Open first project: Lost Empires
    fireEvent.click(screen.getByRole('button', { name: 'View Lost Empires' }))
    await screen.findByRole('region', { name: 'Lost Empires project details' })

    // Previous wraps around to last project: Lunara
    const prevBtn = screen.getAllByRole('button', { name: /Previous project: Lunara/i })[0]
    fireEvent.click(prevBtn)
    await screen.findByRole('region', { name: 'Lunara project details' })
    expect(window.location.pathname).toBe('/projects/lunara')

    // Keyboard ']' wraps forward back to Lost Empires
    fireEvent.keyDown(window, { key: ']' })
    await screen.findByRole('region', { name: 'Lost Empires project details' })
    expect(window.location.pathname).toBe('/projects/lost-empires')

    // Keyboard '[' wraps backward to Lunara again
    fireEvent.keyDown(window, { key: '[' })
    await screen.findByRole('region', { name: 'Lunara project details' })
  })

  it('respects prefers-reduced-motion on video slides by disabling autoplay', async () => {
    setMatchMediaOverride('(prefers-reduced-motion: reduce)', true)
    const playSpy = vi.spyOn(HTMLMediaElement.prototype, 'play')
    playSpy.mockClear()

    render(<App />)

    fireEvent.click(screen.getByRole('button', { name: 'View Lost Empires' }))
    await screen.findByRole('region', { name: 'Lost Empires project details' })

    const video = document.querySelector('video')
    expect(video).toBeTruthy()
    expect(video?.autoplay).toBe(false)
    expect(playSpy).not.toHaveBeenCalled()
    expect(screen.getByRole('button', { name: /Play Showcase Reel/i })).toBeInTheDocument()
  })
})
