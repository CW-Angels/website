import { NAV_LINKS } from '../content/site'
import { assetUrl } from '../utils/asset'

export default function Footer() {
  return (
    <footer data-print-hide="true" className="pb-10 pt-2">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="rounded-[16px] border border-blue-hairline bg-blue-wash px-6 py-10 sm:px-10">
          <div className="flex flex-col justify-between gap-8 border-b border-blue-hairline pb-8 md:flex-row md:items-center">
            <div className="max-w-[380px]">
              <a
                href="#top"
                className="inline-flex items-center gap-3 rounded-[6px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-robot-blue"
              >
                <img
                  src={assetUrl('brand/clockwork-angels-mark.svg')}
                  alt="Clockwork Angels emblem"
                  width="48"
                  height="28"
                  className="h-8 w-auto"
                />
                <span className="text-[17px] font-semibold tracking-[-0.03em] text-deep-iron">
                  Clockwork Angels
                </span>
              </a>
              <p className="mt-3 text-[14px] leading-[1.55] text-robot-black/85">
                Teaching practical AI literacy and sharing free starter kits so lean US nonprofits
                can build a small team of AI helpers—where nothing goes out without your OK and
                sensitive work stays human work.
              </p>
            </div>

            <nav aria-label="Footer sections" className="flex flex-wrap gap-x-6 gap-y-2.5">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="text-[14px] text-deep-steel underline decoration-deep-steel/40 underline-offset-4 transition-colors hover:text-burnt-rust hover:decoration-burnt-rust"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>

          <div className="mt-6 flex flex-col justify-between gap-3 text-[13px] text-robot-black/80 sm:flex-row sm:items-center">
            <p>© 2026 Clockwork Angels · Forming Nonprofit in Illinois · Remote Nationwide (US)</p>
            <p>
              Privacy Policy · Terms of Use · Nonprofit Disclosures — publishing before public
              launch
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
