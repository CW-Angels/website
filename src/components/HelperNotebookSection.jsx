import { useEffect, useState } from 'react'
import { Check, Copy, ShieldAlert } from 'lucide-react'
import { KITCHEN_TABLE_FILM } from '../content/film'
import { HELPER_CARDS } from '../content/helpers'
import { scrollToId } from '../utils/motion'
import FilmTheatre from './FilmTheatre'

export default function HelperNotebookSection({
  activeTab,
  onSelectTab,
  onFocusSignup,
  kitchenTablePlayTrigger = 0,
}) {
  const [viewMode, setViewMode] = useState('after')
  const [copiedId, setCopiedId] = useState('')
  const [filmExpanded, setFilmExpanded] = useState(false)

  const activeIndex = Math.max(
    0,
    HELPER_CARDS.findIndex((card) => card.id === activeTab),
  )
  const activeCard = HELPER_CARDS[activeIndex] || HELPER_CARDS[0]

  useEffect(() => {
    setCopiedId('')
  }, [activeTab])

  useEffect(() => {
    if (!copiedId) return undefined
    const timer = window.setTimeout(() => setCopiedId(''), 2800)
    return () => window.clearTimeout(timer)
  }, [copiedId])

  function handleTabKeyDown(e, index) {
    let nextIdx = null
    if (e.key === 'ArrowRight') nextIdx = (index + 1) % HELPER_CARDS.length
    if (e.key === 'ArrowLeft') nextIdx = (index - 1 + HELPER_CARDS.length) % HELPER_CARDS.length
    if (e.key === 'Home') nextIdx = 0
    if (e.key === 'End') nextIdx = HELPER_CARDS.length - 1
    if (nextIdx === null) return

    e.preventDefault()
    const target = HELPER_CARDS[nextIdx]
    onSelectTab(target.id)
    document.getElementById(`notebook-tab-${target.id}`)?.focus()
  }

  async function handleCopyPrompt(card) {
    try {
      await navigator.clipboard.writeText(card.starterPrompt)
      setCopiedId(card.id)
    } catch {
      setCopiedId('fallback')
    }
  }

  return (
    <section
      id="notebook"
      data-print-hide="true"
      className="scroll-mt-[108px] border-b border-copper-border bg-apricot-wash py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-copper-border pb-4">
          <p className="text-[12px] tracking-[0.08em] uppercase text-burnt-rust">
            02 · Free Starter Kits &amp; Written Playbooks · Start With One First Win
          </p>
          <p className="text-[12px] tracking-[0.08em] uppercase text-deep-steel">
            ZERO SENSITIVE DATA · PC OR MAC · SUBSCRIPTION-FRIENDLY
          </p>
        </div>

        <div className="mt-8 grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
          <div className={filmExpanded ? 'lg:col-span-12' : 'lg:col-span-5'}>
            <h2 className="text-[32px] leading-[1.08] font-semibold tracking-[-0.03em] text-deep-iron sm:text-[42px]">
              You can&apos;t even hire what you don&apos;t know you need.
            </h2>
            <p className="font-editorial-480 mt-4 text-[18px] leading-[1.48] text-robot-black">
              Watch how one small helper clears the second shift—drafting from messy notes, waiting
              for your OK, and keeping sensitive client work locked in human hands. Then open a free
              written playbook below to test tonight.
            </p>
          </div>
          <div className={filmExpanded ? 'lg:col-span-12' : 'lg:col-span-7'}>
            <FilmTheatre
              film={KITCHEN_TABLE_FILM}
              idPrefix="kitchen-table-film"
              preload="metadata"
              captionsAlwaysOn
              expanded={filmExpanded}
              onExpandedChange={setFilmExpanded}
              playTrigger={kitchenTablePlayTrigger}
              endKicker="Nothing goes out without your OK · Sensitive work stays human"
              endHeading="Start with one First Win."
              primaryActionLabel="Open the First Win starter kit"
              onPrimaryAction={() => {
                setFilmExpanded(false)
                onSelectTab('newsletters')
                window.setTimeout(() => {
                  const tabEl = document.getElementById('notebook-tab-newsletters')
                  scrollToId('notebook-tablist', tabEl, 'start')
                }, 40)
              }}
              secondaryActionLabel="Get the weekly briefing"
              onSecondaryAction={() => {
                setFilmExpanded(false)
                onFocusSignup?.()
              }}
            />
          </div>
        </div>

        {/* Accessible Tablist across all 4 Helper Cards */}
        <div
          id="notebook-tablist"
          role="tablist"
          aria-label="Nonprofit AI workflow examples"
          className="mt-9 grid scroll-mt-[120px] gap-2 sm:grid-cols-2 lg:grid-cols-4"
        >
          {HELPER_CARDS.map((item, idx) => {
            const selected = item.id === activeCard.id
            return (
              <button
                key={item.id}
                id={`notebook-tab-${item.id}`}
                role="tab"
                type="button"
                aria-selected={selected}
                aria-controls={`notebook-panel-${item.id}`}
                tabIndex={selected ? 0 : -1}
                onClick={() => onSelectTab(item.id)}
                onKeyDown={(e) => handleTabKeyDown(e, idx)}
                className={`cursor-pointer rounded-[8px] border px-4 py-3 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-robot-blue ${
                  selected
                    ? 'border-burnt-rust bg-chassis-ivory text-deep-iron'
                    : 'border-copper-border bg-apricot-wash text-robot-black/85 hover:border-robot-orange hover:bg-chassis-ivory/70'
                }`}
              >
                <span className="block text-[11px] tracking-[0.08em] uppercase text-burnt-rust tabular-nums">
                  {item.num} · {item.category}
                </span>
                <span className="mt-1 block text-[15px] font-semibold">{item.title}</span>
              </button>
            )
          })}
        </div>

        {/* All 4 Tabpanels mounted in DOM (hidden when inactive) so aria-controls is always valid */}
        {HELPER_CARDS.map((card) => {
          const isSelected = card.id === activeCard.id
          return (
            <div
              key={card.id}
              id={`notebook-panel-${card.id}`}
              role="tabpanel"
              aria-labelledby={`notebook-tab-${card.id}`}
              hidden={!isSelected}
              className="mt-4 rounded-[12px] border border-copper-border bg-chassis-ivory p-5 sm:p-8"
            >
              <div className="flex flex-col justify-between gap-4 border-b border-copper-border/80 pb-5 md:flex-row md:items-end">
                <div className="max-w-[680px]">
                  <span className="inline-block rounded-[4px] border border-copper-border bg-apricot-wash px-2.5 py-0.5 text-[11px] tracking-[0.06em] uppercase text-burnt-rust">
                    Example · {card.category}
                  </span>
                  <h3 className="mt-2.5 text-[24px] leading-[1.2] font-semibold tracking-[-0.02em] text-deep-iron sm:text-[28px]">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-[16px] leading-[1.52] text-robot-black/85">
                    {card.summary}
                  </p>
                </div>

                {/* WCAG AA >= 5.88:1 resting on Burnt Rust active button */}
                <div
                  role="group"
                  aria-label="Example view toggle"
                  className="inline-flex shrink-0 rounded-[8px] border border-copper-border bg-apricot-wash p-1"
                >
                  <button
                    type="button"
                    aria-pressed={viewMode === 'before'}
                    onClick={() => setViewMode('before')}
                    className={`cursor-pointer rounded-[6px] px-3.5 py-1.5 text-[13px] transition-colors ${
                      viewMode === 'before'
                        ? 'bg-robot-black text-chassis-ivory'
                        : 'text-robot-black/85 hover:text-burnt-rust'
                    }`}
                  >
                    Before (messy notes)
                  </button>
                  <button
                    type="button"
                    aria-pressed={viewMode === 'after'}
                    onClick={() => setViewMode('after')}
                    className={`cursor-pointer rounded-[6px] px-3.5 py-1.5 text-[13px] transition-colors ${
                      viewMode === 'after'
                        ? 'bg-burnt-rust text-chassis-ivory'
                        : 'text-robot-black/85 hover:text-burnt-rust'
                    }`}
                  >
                    After (ready draft)
                  </button>
                </div>
              </div>

              <div className="mt-6 grid gap-6 lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div
                      className={`rounded-[8px] border p-4 sm:p-5 ${
                        viewMode === 'before'
                          ? 'border-robot-black bg-blue-mist'
                          : 'hidden border-blue-hairline bg-blue-mist/60 sm:block'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 border-b border-blue-hairline pb-2 text-[11px] tracking-[0.06em] uppercase text-deep-steel">
                        <span>{card.before.label}</span>
                        <span>{card.before.meta}</span>
                      </div>
                      <p className="mt-3 whitespace-pre-line text-[14px] leading-[1.6] text-robot-black/90">
                        {card.before.text}
                      </p>
                    </div>

                    <div
                      className={`rounded-[8px] border p-4 sm:p-5 ${
                        viewMode === 'after'
                          ? 'border-copper-glow bg-apricot-wash'
                          : 'hidden border-copper-border bg-apricot-wash/60 sm:block'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 border-b border-copper-border pb-2 text-[11px] tracking-[0.06em] uppercase text-burnt-rust">
                        <span>{card.after.label}</span>
                        <span>{card.after.meta}</span>
                      </div>
                      <p className="mt-3 whitespace-pre-line text-[14px] leading-[1.6] text-deep-iron">
                        {card.after.text}
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 rounded-[8px] border border-blue-hairline bg-blue-mist p-4 sm:p-5">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-blue-hairline pb-2.5">
                      <span className="text-[12px] font-semibold tracking-[0.06em] uppercase text-deep-steel">
                        How a quiet helper runs this
                      </span>
                      <span className="text-[11px] tracking-[0.06em] uppercase text-burnt-rust">
                        Example workflow
                      </span>
                    </div>
                    <ol className="mt-3.5 grid gap-3 sm:grid-cols-3">
                      {card.workflowSteps.map((step, i) => (
                        <li key={step.label} className="text-[13px] leading-[1.5]">
                          <span className="block text-[11px] font-semibold tracking-[0.06em] uppercase text-deep-steel tabular-nums">
                            0{i + 1} · {step.label}
                          </span>
                          <span className="mt-1 block text-robot-black/90">{step.detail}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                </div>

                <div className="flex flex-col justify-between rounded-[8px] border border-blue-hairline bg-blue-wash p-5 lg:col-span-5">
                  <div>
                    <div className="flex items-center justify-between gap-2 border-b border-blue-hairline pb-2.5">
                      <span className="text-[12px] font-semibold tracking-[0.06em] uppercase text-deep-iron">
                        Free starter playbook to try tonight
                      </span>
                      <span className="text-[11px] text-deep-steel">Fill in [brackets]</span>
                    </div>
                    <pre className="mt-3 whitespace-pre-wrap font-sans text-[13px] leading-[1.58] text-robot-black">
                      {card.starterPrompt}
                    </pre>
                  </div>

                  <div className="mt-5 border-t border-blue-hairline pt-4">
                    <button
                      type="button"
                      onClick={() => handleCopyPrompt(card)}
                      className="btn-secondary inline-flex min-h-[42px] w-full cursor-pointer items-center justify-center gap-2 px-4 py-2 text-[14px]"
                    >
                      {copiedId === card.id ? (
                        <>
                          <Check className="h-4 w-4" aria-hidden="true" />
                          Copied starter playbook
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4" aria-hidden="true" />
                          Copy starter playbook
                        </>
                      )}
                    </button>

                    <p
                      role="status"
                      aria-live="polite"
                      className="mt-2 min-h-[16px] text-[12px] text-burnt-rust"
                    >
                      {copiedId === card.id
                        ? 'Starter prompt copied. Replace the [brackets] before running it.'
                        : copiedId === 'fallback'
                          ? 'Select the prompt text above to copy manually.'
                          : ''}
                    </p>

                    <div className="mt-2 flex items-start gap-2 rounded-[6px] border border-copper-border bg-apricot-wash p-3 text-[12px] leading-[1.45] text-burnt-rust">
                      <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{card.privacyNote}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
