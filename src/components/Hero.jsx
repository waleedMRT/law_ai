import ShaderHero from './ShaderHero.jsx'
import RollButton from './RollButton.jsx'

function BadgeSeal({ className = '' }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
      <path
        d="M24 2 L29.5 7.5 L37 6 L38.5 13.5 L45 17.5 L41.5 24 L45 30.5 L38.5 34.5 L37 42 L29.5 40.5 L24 46 L18.5 40.5 L11 42 L9.5 34.5 L3 30.5 L6.5 24 L3 17.5 L9.5 13.5 L11 6 L18.5 7.5 Z"
        fill="currentColor"
      />
      <path
        d="M16 24.5 L21.2 29.5 L32 18"
        stroke="#0F172A"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </svg>
  )
}

export default function Hero() {
  return (
    <section id="home" className="relative flex min-h-screen w-full items-center overflow-hidden bg-[#F5F5F5]">
      {/* Animated shader overlay */}
      <ShaderHero className="absolute inset-0 h-full w-full opacity-70 mix-blend-multiply" />

      {/* Content */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 pb-16 pt-40 sm:px-10 sm:pt-48 lg:px-16">
        <div className="max-w-3xl">
          <span className="mb-6 inline-flex items-center rounded-full bg-[#0F172A]/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#0F172A]/70">
            Merabet Law Firm
          </span>

          <h1 className="font-display text-4xl font-medium leading-[1.1] text-[#0F172A] sm:text-6xl lg:text-7xl">
            Protecting your rights with trusted legal expertise and strategic representation.
          </h1>

          <div className="mt-10 flex flex-wrap items-center gap-6">
            <RollButton variant="gold" href="#contact">
              Schedule a Consultation
            </RollButton>

            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#C9A227] shadow-[0_8px_24px_rgba(15,23,42,0.08)]">
                <BadgeSeal className="h-6 w-6" />
              </span>
              <div className="leading-tight">
                <p className="text-sm font-semibold text-[#0F172A]">Trusted Legal Advisors</p>
                <span className="inline-flex items-center rounded-full bg-[#0F172A] px-2.5 py-0.5 text-[11px] font-medium text-white">
                  Since 2015
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
