import { useState } from 'react'
import { Clock, Menu } from 'lucide-react'
import RollButton from './RollButton.jsx'
import MobileMenu from './MobileMenu.jsx'
import useLondonTime from '../hooks/useLondonTime.js'

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Practice Areas', href: '#practice-areas' },
  { label: 'About', href: '#about' },
  { label: 'Articles', href: '#articles' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const time = useLondonTime()

  return (
    <>
      <header className="fixed top-4 left-0 right-0 z-50 px-4 sm:px-6">
        <nav className="mx-auto flex max-w-[1440px] items-center justify-between rounded-full liquid-glass px-3 py-3 sm:px-4">
          {/* LEFT: logo + links */}
          <div className="flex items-center gap-8">
            <a href="#home" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#0F172A] text-sm font-semibold tracking-wide text-white">
              ML
            </a>

            <ul className="hidden items-center gap-7 text-sm font-medium text-[#0F172A]/80 lg:flex">
              {NAV_LINKS.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="transition-colors hover:text-[#0F172A]">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* RIGHT: availability + CTA (desktop), menu toggle (mobile) */}
          <div className="flex items-center gap-4">
            <div className="hidden items-center gap-2 text-xs font-medium text-[#0F172A]/70 xl:flex">
              <span>Available for Legal Consultations</span>
              <span className="flex items-center gap-1 rounded-full bg-[#0F172A]/5 px-2.5 py-1 text-[#0F172A]">
                <Clock size={13} />
                {time} in London
              </span>
            </div>

            <RollButton variant="navy" href="#contact" className="hidden sm:inline-flex">
              Book a Consultation
            </RollButton>

            <button
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              className="flex h-11 w-11 items-center justify-center rounded-full bg-[#0F172A]/5 text-[#0F172A] sm:hidden"
            >
              <Menu size={20} />
            </button>
          </div>
        </nav>
      </header>

      <MobileMenu open={open} onClose={() => setOpen(false)} time={time} links={NAV_LINKS} />
    </>
  )
}
