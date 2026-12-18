import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { FAQ_ITEMS, PRINCIPLES } from '../content/site'

export default function AboutFaqSection() {
  const [openFaqId, setOpenFaqId] = useState(FAQ_ITEMS[0].id)

  return (
    <section
      id="about"
      data-print-hide="true"
      className="scroll-mt-[108px] border-b border-blue-hairline py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        {/* Deep Steel Mission Band (verified WCAG AA >= 5.0:1 with chassis-ivory/92+) */}
        <div className="rounded-[16px] bg-deep-steel px-6 py-10 text-chassis-ivory sm:px-10 lg:px-12 lg:py-14">
          <p className="text-[12px] tracking-[0.08em] uppercase text-chassis-ivory/92">
            06 · About Clockwork Angels
          </p>

          <div className="mt-4 grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <h2 className="text-[32px] leading-[1.08] font-semibold tracking-[-0.03em] text-chassis-ivory sm:text-[42px]">
                Machinery built for great works.
              </h2>
              <p className="mt-4 text-[16px] leading-[1.6] text-chassis-ivory/92">
                <strong className="text-chassis-ivory">Clockwork</strong> stands for machinery.{' '}
                <strong className="text-chassis-ivory">Angels</strong> stands for the conviction
                that machinery can serve great works—small, reliable AI helpers quietly backing up
                community leaders so humans spend more energy on the people they serve.
              </p>
              <p className="mt-3 text-[15px] leading-[1.6] text-chassis-ivory/92">
                Clockwork Angels is a forming independent nonprofit founded in Illinois, governed by
                a 3-person board and operating 100% remotely across the United States. We test
                everything on ourselves first and build in public.
              </p>
            </div>

            <div className="space-y-4 border-t border-chassis-ivory/25 pt-5 lg:col-span-6 lg:border-t-0 lg:border-l lg:pl-8 lg:pt-0">
              <div>
                <h3 className="text-[15px] font-semibold uppercase tracking-[0.06em] text-chassis-ivory">
                  Who this is built for
                </h3>
                <p className="mt-1.5 text-[14px] leading-[1.58] text-chassis-ivory/92">
                  Lean US nonprofits, neighborhood pantries, mutual aid efforts, and grassroots
                  community projects doing genuine good—especially teams that cannot afford paid
                  for-profit tech firms.
                </p>
              </div>
              <div className="border-t border-chassis-ivory/20 pt-4">
                <h3 className="text-[15px] font-semibold uppercase tracking-[0.06em] text-chassis-ivory">
                  Who this is not for
                </h3>
                <p className="mt-1.5 text-[14px] leading-[1.58] text-chassis-ivory/92">
                  Political campaigns, partisan advocacy, or well-funded institutions that already
                  have dedicated engineering budgets or retained agencies.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-9 grid gap-6 border-t border-chassis-ivory/25 pt-8 sm:grid-cols-2 lg:grid-cols-4">
            {PRINCIPLES.map((item) => (
              <div key={item.title}>
                <h3 className="text-[16px] font-semibold text-chassis-ivory">{item.title}</h3>
                <p className="mt-2 text-[14px] leading-[1.55] text-chassis-ivory/92">{item.body}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Honest FAQ (all panels rendered in DOM and hidden via hidden attribute so aria-controls is valid) */}
        <div className="mt-14">
          <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-blue-hairline pb-4">
            <p className="text-[12px] tracking-[0.08em] uppercase text-deep-steel">
              07 · Honest Questions &amp; Straight Answers
            </p>
          </div>

          <div className="mt-6 grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2 className="text-[28px] leading-[1.1] font-semibold tracking-[-0.025em] text-deep-iron sm:text-[34px]">
                No catch. Here are the details upfront.
              </h2>
            </div>

            <div className="divide-y divide-blue-hairline border-y border-blue-hairline lg:col-span-8">
              {FAQ_ITEMS.map((item) => {
                const isOpen = openFaqId === item.id
                return (
                  <div key={item.id}>
                    <h3>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={`faq-panel-${item.id}`}
                        onClick={() => setOpenFaqId(isOpen ? '' : item.id)}
                        className="flex min-h-[56px] w-full cursor-pointer items-center justify-between gap-4 py-4 text-left text-[17px] font-semibold text-deep-iron transition-colors hover:text-burnt-rust focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-robot-blue"
                      >
                        <span>{item.question}</span>
                        <ChevronDown
                          className={`h-5 w-5 shrink-0 text-deep-steel transition-transform duration-150 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                    </h3>
                    <div
                      id={`faq-panel-${item.id}`}
                      hidden={!isOpen}
                      className="pb-5 pr-8 text-[15px] leading-[1.6] text-robot-black/85"
                    >
                      {item.answer}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
