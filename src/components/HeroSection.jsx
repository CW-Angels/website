import { useEffect, useRef, useState } from 'react'
import { ArrowDown } from 'lucide-react'
import FilmTheatre from './FilmTheatre'
import SignupForm from './SignupForm'
import { assetUrl } from '../utils/asset'

export default function HeroSection({ heroEmailRef, onFocusSignup, onWatchKitchenTable }) {
  const [theatreExpanded, setTheatreExpanded] = useState(false)
  const pendingSignupScrollRef = useRef(false)

  // Wait until React commits the collapsed layout before scrolling & focusing #signup
  useEffect(() => {
    if (!theatreExpanded && pendingSignupScrollRef.current) {
      pendingSignupScrollRef.current = false
      onFocusSignup()
    }
  }, [theatreExpanded, onFocusSignup])

  function handleEndFilmSignup() {
    if (theatreExpanded) {
      pendingSignupScrollRef.current = true
      setTheatreExpanded(false)
    } else {
      onFocusSignup()
    }
  }

  return (
    <section data-print-hide="true" className="hero-wash border-b border-blue-hairline">
      <div className="mx-auto max-w-[1200px] px-5 pb-12 pt-8 sm:px-8 lg:pb-16 lg:pt-10">
        {/* Swiss editorial metadata rail */}
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1 border-b border-blue-hairline pb-3 text-[12px] tracking-[0.08em] uppercase text-deep-steel">
          <span>Forming Independent Nonprofit · Illinois</span>
          <span>100% Remote Nationwide (US) · Free Core Program</span>
        </div>

        {/* Full-width H1 */}
        <div className="hero-enter mt-6 border-b border-blue-hairline pb-7">
          <h1 className="max-w-[980px] text-[36px] leading-[1.04] font-semibold tracking-[-0.035em] text-deep-iron sm:text-[48px] lg:text-[56px]">
            You started your nonprofit to help people, not to drown in admin.
          </h1>
        </div>

        {/* 12-column spread: Mobile puts Film first directly under H1; Desktop collapses 5/7 and expands inline to 12 */}
        <div className="mt-7 grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
          <div
            className={`hero-enter-delay ${
              theatreExpanded ? 'order-1 lg:col-span-12' : 'order-1 lg:order-2 lg:col-span-7'
            }`}
          >
            <FilmTheatre
              idPrefix="hero-film-theatre"
              expanded={theatreExpanded}
              onExpandedChange={setTheatreExpanded}
              onEndSignup={handleEndFilmSignup}
              secondaryActionLabel="Next: what AI can actually do · 1:04"
              onSecondaryAction={() => {
                if (theatreExpanded) setTheatreExpanded(false)
                onWatchKitchenTable?.()
              }}
            />

            {!theatreExpanded && (
              <div className="mt-6 hidden items-center justify-start gap-2 pl-2 lg:flex">
                <button
                  type="button"
                  onClick={onFocusSignup}
                  aria-label="Clockwork Angel bot pointing to the signup form: You want to get started?"
                  className="group flex cursor-pointer items-start gap-1 rounded-[12px] text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-robot-blue"
                >
                  <img
                    src={assetUrl('images/angel-pointing-left.png')}
                    alt="Orange Clockwork Angel robot smiling and pointing left toward the signup form"
                    width="714"
                    height="785"
                    className="h-auto w-[215px] shrink-0 transition-transform duration-200 group-hover:-translate-x-1 xl:w-[235px]"
                  />
                  <div className="relative mt-9 -ml-2 max-w-[240px] rounded-[14px] border border-copper-border bg-chassis-ivory px-4 py-3 shadow-[0_6px_20px_rgba(30,30,30,0.06)] transition-transform duration-200 group-hover:-translate-y-0.5">
                    {/* Speech bubble tail pointing toward the Angel bot's face */}
                    <span
                      aria-hidden="true"
                      className="absolute top-6 -left-[7px] h-3.5 w-3.5 rotate-45 border-b border-l border-copper-border bg-chassis-ivory"
                    />
                    <p className="relative text-[17px] leading-[1.3] font-semibold tracking-[-0.015em] text-deep-iron">
                      You want to get started?
                    </p>
                    <p className="relative mt-1 text-[13px] leading-[1.4] text-burnt-rust">
                      ← Right over there
                    </p>
                  </div>
                </button>
              </div>
            )}
          </div>

          <div
            className={`hero-enter ${
              theatreExpanded
                ? 'order-2 grid gap-8 border-t border-blue-hairline pt-7 lg:col-span-12 lg:grid-cols-12 lg:items-start'
                : 'order-2 lg:order-1 lg:col-span-5'
            }`}
          >
            <div className={theatreExpanded ? 'lg:col-span-6' : ''}>
              <p className="font-editorial-480 text-[19px] leading-[1.42] tracking-[-0.01em] text-robot-black sm:text-[21px]">
                For-profit companies pay agencies thousands to run AI helpers behind the scenes.
                Clockwork Angels is a free nonprofit program teaching lean US nonprofits real AI
                literacy—starting with one safe workflow and growing step by step into a small team
                of AI helpers where nothing goes out without your OK.
              </p>

              {!theatreExpanded && (
                <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2">
                  <a
                    href="#notebook"
                    className="inline-flex items-center gap-1.5 text-[14px] font-medium text-burnt-rust underline decoration-burnt-rust/40 underline-offset-4 transition-colors hover:text-deep-iron hover:decoration-deep-iron"
                  >
                    Try the 1-hour First Win starter kit
                    <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                  <a
                    href="#how-it-works"
                    className="inline-flex items-center gap-1.5 text-[14px] text-deep-steel underline decoration-deep-steel/40 underline-offset-4 transition-colors hover:text-burnt-rust hover:decoration-burnt-rust"
                  >
                    Map your 40-hour week
                  </a>
                </div>
              )}
            </div>

            <div
              id="signup"
              className={`rounded-[12px] border border-blue-hairline bg-blue-wash p-5 ${
                theatreExpanded ? 'lg:col-span-6' : 'mt-6'
              }`}
            >
              <SignupForm
                idPrefix="hero"
                inputRef={heroEmailRef}
                labelText="Get the weekly briefing & workshop invites"
                formLabel="Hero weekly briefing and workshop signup"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
