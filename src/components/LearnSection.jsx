import { ArrowRight, Calendar, ChevronDown, Mail, Users, Youtube } from 'lucide-react'
import { useState } from 'react'
import { LAUNCH } from '../config/launch'
import { SAMPLE_BRIEFING, WORKSHOP_AGENDA } from '../content/site'

export default function LearnSection({ onFocusSignup }) {
  const [sampleOpen, setSampleOpen] = useState(true)

  return (
    <section
      id="learn"
      data-print-hide="true"
      className="scroll-mt-[108px] border-b border-blue-hairline bg-blue-wash py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-blue-hairline pb-4">
          <p className="text-[12px] tracking-[0.08em] uppercase text-deep-steel">
            04 · Learn · Workshops &amp; Weekly Briefing
          </p>
          <p className="text-[12px] tracking-[0.08em] uppercase text-deep-steel">
            ALWAYS FREE · ZERO PRESSURE
          </p>
        </div>

        <div className="mt-10 grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Live Google Meet Workshop Format */}
          <div className="lg:col-span-6">
            <h2 className="text-[32px] leading-[1.08] font-semibold tracking-[-0.03em] text-deep-iron sm:text-[40px]">
              Live workshops built for non-technical leaders.
            </h2>
            <p className="mt-3 text-[16px] leading-[1.58] text-robot-black/85">
              AI shifts every week, and nobody running a local program has spare evenings to chase
              hype. Every live Google Meet workshop lasts 60 minutes, stays strictly plain-English,
              and focuses on real bottlenecks you bring into the room.
            </p>

            <div className="mt-6 divide-y divide-blue-hairline border-y border-blue-hairline">
              {WORKSHOP_AGENDA.map((slot) => (
                <div key={slot.window} className="grid gap-2 py-4 sm:grid-cols-12 sm:gap-4">
                  <div className="text-[12px] font-semibold tracking-[0.07em] uppercase text-deep-steel tabular-nums sm:col-span-3">
                    {slot.window}
                  </div>
                  <div className="sm:col-span-9">
                    <h3 className="text-[17px] font-semibold text-deep-iron">{slot.title}</h3>
                    <p className="mt-1 text-[14px] leading-[1.55] text-robot-black/85">
                      {slot.body}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onFocusSignup}
                className="btn-primary inline-flex min-h-[44px] cursor-pointer items-center gap-2 px-5 py-2.5 text-[14px]"
              >
                <Calendar className="h-4 w-4" aria-hidden="true" />
                Get workshop dates by email
              </button>
              <span className="text-[13px] text-robot-black/80">
                Hosted live on Google Meet · Join sessions once dates open
              </span>
            </div>
          </div>

          {/* Right Column: Sample Weekly Briefing Specimen */}
          <div className="lg:col-span-6">
            <div className="rounded-[12px] border border-blue-hairline bg-chassis-ivory p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-blue-hairline pb-3">
                <div className="flex items-center gap-2">
                  <Mail className="h-4 w-4 text-deep-steel" aria-hidden="true" />
                  <span className="text-[12px] font-semibold tracking-[0.07em] uppercase text-deep-steel">
                    {SAMPLE_BRIEFING.badge}
                  </span>
                </div>
                <button
                  type="button"
                  aria-expanded={sampleOpen}
                  onClick={() => setSampleOpen((prev) => !prev)}
                  className="inline-flex cursor-pointer items-center gap-1 text-[12px] text-deep-steel underline underline-offset-4 hover:text-burnt-rust"
                >
                  {sampleOpen ? 'Hide sample' : 'Peek inside'}
                  <ChevronDown
                    className={`h-3.5 w-3.5 transition-transform ${sampleOpen ? 'rotate-180' : ''}`}
                    aria-hidden="true"
                  />
                </button>
              </div>

              <h3 className="mt-4 text-[19px] leading-[1.3] font-semibold text-deep-iron">
                {SAMPLE_BRIEFING.subject}
              </h3>
              <p className="mt-1 text-[12px] tracking-[0.04em] uppercase text-deep-steel">
                {SAMPLE_BRIEFING.readTime}
              </p>

              {sampleOpen && (
                <div className="mt-4 space-y-4 border-t border-blue-hairline pt-4 text-[14px] leading-[1.58] text-robot-black/85">
                  <p>{SAMPLE_BRIEFING.intro}</p>
                  <div className="rounded-[8px] border border-copper-border bg-apricot-wash p-4">
                    <h4 className="text-[14px] font-semibold text-deep-iron">
                      {SAMPLE_BRIEFING.tryThisTitle}
                    </h4>
                    <p className="mt-1.5 text-[13px] leading-[1.55] text-robot-black/85">
                      {SAMPLE_BRIEFING.tryThisBody}
                    </p>
                  </div>
                  <div className="rounded-[8px] border border-blue-hairline bg-blue-mist p-4">
                    <h4 className="text-[14px] font-semibold text-deep-iron">
                      {SAMPLE_BRIEFING.ignoreThisTitle}
                    </h4>
                    <p className="mt-1.5 text-[13px] leading-[1.55] text-robot-black/85">
                      {SAMPLE_BRIEFING.ignoreThisBody}
                    </p>
                  </div>
                  <p className="border-t border-blue-hairline pt-3 text-[12px] text-deep-steel">
                    {SAMPLE_BRIEFING.nextWorkshop}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Quiet Go Further Hairline Row: YouTube & Optional Skool */}
        <div className="mt-12 grid gap-6 border-t border-blue-hairline pt-8 md:grid-cols-2">
          <div className="flex flex-col justify-between gap-4 border-l-2 border-robot-blue pl-5">
            <div>
              <div className="flex items-center gap-2 text-[12px] tracking-[0.07em] uppercase text-deep-steel">
                <Youtube className="h-4 w-4" aria-hidden="true" />
                <span>Go Further · Public Video</span>
              </div>
              <h3 className="mt-1.5 text-[20px] font-semibold text-deep-iron">
                YouTube Demos &amp; Fix Notes
              </h3>
              <p className="mt-1.5 text-[14px] leading-[1.55] text-robot-black/85">
                We test everything on ourselves first—sharing every free starter kit, short video
                walkthrough, and what broke along the way (plus how we fixed it with AI).
              </p>
            </div>
            <div>
              {LAUNCH.youtubeLive ? (
                <a
                  href={LAUNCH.youtubeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-[14px] text-deep-steel underline underline-offset-4 hover:text-burnt-rust"
                >
                  Watch on YouTube
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              ) : (
                <span className="text-[13px] font-semibold tracking-[0.04em] uppercase text-deep-steel">
                  YouTube channel · Opening at launch
                </span>
              )}
            </div>
          </div>

          <div className="flex flex-col justify-between gap-4 border-l-2 border-copper-glow pl-5">
            <div>
              <div className="flex items-center gap-2 text-[12px] tracking-[0.07em] uppercase text-burnt-rust">
                <Users className="h-4 w-4" aria-hidden="true" />
                <span>Separate Optional Add-On · ~$10/month · Never Required</span>
              </div>
              <h3 className="mt-1.5 text-[20px] font-semibold text-deep-iron">
                Optional Skool Community
              </h3>
              <p className="mt-1.5 text-[14px] leading-[1.55] text-robot-black/85">
                All core starter kits and written playbooks stay 100% free outside Skool. Skool is
                strictly a separate, voluntary add-on for teams wanting deeper advanced discussions
                (kept separate from tax-deductible charitable donations).
              </p>
            </div>
            <div>
              {LAUNCH.skoolLive ? (
                <a
                  href={LAUNCH.skoolUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-[14px] text-burnt-rust underline underline-offset-4 hover:text-deep-iron"
                >
                  Explore Skool Community
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              ) : (
                <span className="text-[13px] font-semibold tracking-[0.04em] uppercase text-burnt-rust">
                  Optional Skool hub · Opening at launch
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
