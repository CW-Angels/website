import { useEffect, useRef, useState } from 'react'
import { ArrowRight, Menu, X } from 'lucide-react'
import { LAUNCH } from '../config/launch'
import { NAV_LINKS } from '../content/site'
import { assetUrl } from '../utils/asset'

export default function Navbar({ onFocusSignup }) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const menuBtnRef = useRef(null)

  useEffect(() => {
    if (typeof window.matchMedia !== 'function') return undefined
    const mq = window.matchMedia('(min-width: 768px)')
    function onChange(e) {
      if (e.matches) setMobileOpen(false)
    }
    if (typeof mq.addEventListener === 'function') {
      mq.addEventListener('change', onChange)
      return () => mq.removeEventListener('change', onChange)
    }
    return undefined
  }, [])

  useEffect(() => {
    if (!mobileOpen) return undefined

    function onKeyDown(e) {
      if (e.key === 'Escape') {
        e.stopPropagation()
        setMobileOpen(false)
        window.setTimeout(() => menuBtnRef.current?.focus(), 0)
      }
    }

    // Capture phase ensures mobile drawer handles Escape before underlying section listeners
    window.addEventListener('keydown', onKeyDown, true)
    return () => window.removeEventListener('keydown', onKeyDown, true)
  }, [mobileOpen])

  function handleCtaClick() {
    setMobileOpen(false)
    onFocusSignup()
  }

  return (
    <div data-print-hide="true" className="sticky top-0 z-40">
      {LAUNCH.isPreviewBuild && (
        <div className="border-b border-blue-hairline bg-blue-wash px-4 py-1.5 text-center text-[12px] tracking-[0.02em] text-robot-black/80">
          Preview build — newsletter and volunteer forms run locally without sending data until launch.
        </div>
      )}

      <header className="border-b border-blue-hairline bg-blue-mist/95 backdrop-blur-sm">
        <div className="mx-auto flex h-[72px] max-w-[1200px] items-center justify-between px-5 sm:px-8">
          <a
            href="#top"
            className="flex items-center gap-3 rounded-[6px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-robot-blue"
          >
            <img
              src={assetUrl('brand/clockwork-angels-mark.svg')}
              alt="Clockwork Angels emblem"
              width="48"
              height="28"
              className="h-8 w-auto"
            />
            <span className="text-[18px] font-semibold tracking-[-0.03em] text-deep-iron">
              Clockwork Angels
            </span>
          </a>

          <nav aria-label="Primary" className="hidden items-center gap-7 md:flex">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-[15px] font-normal text-robot-black transition-colors hover:text-burnt-rust focus-visible:rounded-[4px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-robot-blue"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="hidden items-center md:flex">
            <button
              type="button"
              onClick={handleCtaClick}
              className="btn-primary inline-flex min-h-[40px] cursor-pointer items-center gap-2 px-4 py-2 text-[14px]"
            >
              Get the free briefing
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <button
            ref={menuBtnRef}
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-[6px] border border-blue-hairline bg-blue-wash text-robot-black md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        <div
          id="mobile-nav-drawer"
          hidden={!mobileOpen}
          className="border-t border-blue-hairline bg-blue-mist px-5 py-4 md:hidden"
        >
          <nav aria-label="Mobile" className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center rounded-[6px] px-3 text-[16px] text-robot-black hover:bg-blue-wash hover:text-burnt-rust"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={handleCtaClick}
              className="btn-primary mt-3 flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 px-4 py-2.5 text-[15px]"
            >
              Get the free briefing
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </nav>
        </div>
      </header>
    </div>
  )
}
