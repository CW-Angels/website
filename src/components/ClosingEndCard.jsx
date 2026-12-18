import SignupForm from './SignupForm'
import { assetUrl } from '../utils/asset'

export default function ClosingEndCard() {
  return (
    <section data-print-hide="true" className="py-16 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="grid items-center gap-10 border-t border-blue-hairline pt-12 lg:grid-cols-12">
          {/* Left Page: Shot 08 Film Triad + Email Signup */}
          <div className="lg:col-span-7">
            <p className="text-[12px] tracking-[0.08em] uppercase text-deep-steel">
              08 · Clockwork Angels · Come See What&apos;s Possible
            </p>
            <div className="mt-4 space-y-1 text-[40px] leading-[1.02] font-semibold tracking-[-0.035em] sm:text-[54px] lg:text-[60px]">
              <p className="text-deep-iron">No jargon.</p>
              <p className="text-deep-iron">No pressure.</p>
              <p className="text-robot-orange">Always free.</p>
            </div>

            <div className="mt-7 max-w-[520px] rounded-[12px] border border-blue-hairline bg-blue-wash p-5">
              <SignupForm
                idPrefix="closing"
                labelText="Join the weekly briefing & workshop invites"
                formLabel="Closing weekly briefing and workshop signup"
              />
            </div>
          </div>

          {/* Right Page: Official Lockup Plate mirroring Film Shot 08 */}
          <div className="lg:col-span-5">
            <div className="rounded-[12px] border border-blue-hairline border-t-4 border-t-copper-glow bg-chassis-ivory px-6 py-10 text-center sm:px-10">
              <img
                src={assetUrl('brand/clockwork-angels-lockup.svg')}
                alt="Clockwork Angels winged gear logo and wordmark"
                width="512"
                height="370"
                loading="lazy"
                className="mx-auto h-40 w-auto sm:h-48"
              />
              <p className="mt-5 border-t border-blue-hairline pt-4 text-[12px] tracking-[0.08em] uppercase text-deep-steel">
                Practical AI Literacy &amp; Free Starter Kits for Community Good
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
