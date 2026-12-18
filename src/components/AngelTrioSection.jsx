import { ArrowRight } from 'lucide-react'
import { ANGEL_TRIO } from '../content/angels'
import { HELPER_TEAM_LAYERS, LITERACY_LADDER } from '../content/site'

const ACCENT_STRIPE = {
  blue: 'bg-robot-blue',
  orange: 'bg-copper-glow',
  black: 'bg-robot-black',
}

export default function AngelTrioSection() {
  return (
    <section
      id="three-ways"
      data-print-hide="true"
      className="scroll-mt-[108px] border-b border-blue-hairline py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-blue-hairline pb-4">
          <p className="text-[12px] tracking-[0.08em] uppercase text-deep-steel">
            03 · The AI Literacy Path · Learn · Grow · Build
          </p>
          <p className="text-[12px] tracking-[0.08em] uppercase text-deep-steel">
            TEACH PEOPLE TO FISH · STEP BY STEP
          </p>
        </div>

        <div className="mt-8 max-w-[740px]">
          <h2 className="text-[32px] leading-[1.08] font-semibold tracking-[-0.03em] text-deep-iron sm:text-[42px]">
            Build real AI literacy—from one 1-hour win to a small team of AI helpers.
          </h2>
          <p className="mt-3 text-[17px] leading-[1.52] text-robot-black/85">
            You never start with a complicated system on Day 1. Learn what&apos;s possible through
            plain-English workshops, try free starter kits at your own pace, and grow into modular
            departments only when you&apos;re ready.
          </p>
        </div>

        {/* Open 3-column specimen plates (accent bar isolated inside so hover never erases it) */}
        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {ANGEL_TRIO.map((angel) => (
            <article key={angel.id} className="flex flex-col justify-between">
              <div>
                <a
                  href={angel.actionHref}
                  className="ca-plate-link group block overflow-hidden rounded-[12px] border border-blue-hairline bg-chassis-ivory transition-colors hover:border-deep-steel focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-robot-blue"
                >
                  <div className={`h-1 w-full ${ACCENT_STRIPE[angel.accentRole]}`} aria-hidden="true" />
                  <div className="p-3.5">
                    <div className="flex items-center justify-between gap-2 pb-2.5 text-[11px] tracking-[0.07em] uppercase text-deep-steel">
                      <span>{angel.fig}</span>
                      <span>{angel.budget}</span>
                    </div>

                    <div
                      className={`overflow-hidden rounded-[8px] border border-blue-hairline ${angel.plateBgClass}`}
                    >
                      <picture>
                        <source srcSet={angel.plateWebp} type="image/webp" />
                        <img
                          src={angel.plateJpg}
                          alt={angel.alt}
                          width="600"
                          height="1000"
                          loading="lazy"
                          className="ca-plate-img aspect-[3/5] w-full object-contain"
                        />
                      </picture>
                    </div>
                  </div>
                </a>

                <p className="mt-4 text-[12px] tracking-[0.08em] uppercase text-burnt-rust">
                  {angel.role}
                </p>
                <h3 className="mt-1 text-[22px] leading-[1.2] font-semibold tracking-[-0.02em] text-deep-iron">
                  {angel.title}
                </h3>
                <p className="mt-2.5 text-[15px] leading-[1.55] text-robot-black/85">
                  {angel.body}
                </p>
              </div>

              <div className="mt-4 border-t border-blue-hairline pt-3">
                <a
                  href={angel.actionHref}
                  className="inline-flex items-center gap-1.5 text-[14px] text-deep-steel underline decoration-deep-steel/40 underline-offset-4 transition-colors hover:text-burnt-rust hover:decoration-burnt-rust"
                >
                  {angel.actionLabel}
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>

        {/* 5-Step AI Literacy Ladder */}
        <div className="mt-14 rounded-[12px] border border-blue-hairline bg-chassis-ivory p-6 sm:p-8">
          <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-blue-hairline pb-4">
            <div>
              <p className="text-[12px] tracking-[0.08em] uppercase text-burnt-rust">
                The 5-Step AI Literacy Ladder
              </p>
              <h3 className="mt-1 text-[24px] leading-[1.2] font-semibold tracking-[-0.02em] text-deep-iron">
                Climb at your own speed—stopping at Step 1 or 2 is already a real win.
              </h3>
            </div>
            <p className="text-[12px] tracking-[0.06em] uppercase text-deep-steel">
              PHASE 1 → PHASE 2+
            </p>
          </div>

          <ol className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {LITERACY_LADDER.map((item) => (
              <li
                key={item.step}
                className="rounded-[8px] border border-blue-hairline bg-blue-mist/70 p-4"
              >
                <span className="text-[12px] font-semibold tracking-[0.08em] uppercase text-burnt-rust tabular-nums">
                  STEP {item.step}
                </span>
                <h4 className="mt-1.5 text-[15px] leading-[1.3] font-semibold text-deep-iron">
                  {item.title}
                </h4>
                <p className="mt-1.5 text-[13px] leading-[1.52] text-robot-black/85">
                  {item.detail}
                </p>
              </li>
            ))}
          </ol>
        </div>

        {/* How Your Small Team of AI Helpers Works */}
        <div className="mt-8 rounded-[12px] border border-blue-hairline bg-blue-wash p-6 sm:p-8">
          <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-blue-hairline pb-4">
            <div>
              <p className="text-[12px] tracking-[0.08em] uppercase text-deep-steel">
                When You&apos;re Ready for Step 5
              </p>
              <h3 className="mt-1 text-[22px] leading-[1.2] font-semibold tracking-[-0.02em] text-deep-iron">
                How a small team of AI helpers stays under human control.
              </h3>
            </div>
            <p className="text-[12px] tracking-[0.06em] uppercase text-burnt-rust">
              NOTHING GOES OUT WITHOUT YOUR OK
            </p>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {HELPER_TEAM_LAYERS.map((layer) => (
              <div
                key={layer.tier}
                className="rounded-[8px] border border-blue-hairline bg-chassis-ivory p-4"
              >
                <p className="text-[11px] font-semibold tracking-[0.08em] uppercase text-deep-steel tabular-nums">
                  {layer.tier}
                </p>
                <h4 className="mt-1 text-[16px] font-semibold text-deep-iron">{layer.role}</h4>
                <p className="mt-1.5 text-[13px] leading-[1.55] text-robot-black/85">
                  {layer.detail}
                </p>
              </div>
            ))}
          </div>

          <p className="mt-4 text-[13px] leading-[1.55] text-robot-black/80">
            Runs on your own PC or Mac using predictable AI subscriptions (we share Google Workspace
            and Gemini as our reference example, though you can use any tools you prefer)—with
            optional scaling to affordable rented cloud desktops if your team ever grows to need
            round-the-clock helpers.
          </p>
        </div>
      </div>
    </section>
  )
}
