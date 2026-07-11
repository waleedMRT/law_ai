import { Clock, X } from 'lucide-react'
import RollButton from './RollButton.jsx'

export default function MobileMenu({ open, onClose, time, links }) {
  return (
    <div
      className={`fixed inset-0 z-[60] transition-opacity duration-300 sm:hidden ${
        open ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
      }`}
    >
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="absolute inset-0 bg-[#0F172A]/40 backdrop-blur-sm"
      />

      {/* Sheet */}
      <div
        className={`liquid-glass-strong absolute inset-x-0 bottom-0 rounded-t-[2rem] px-6 pb-8 pt-5 transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${
          open ? 'translate-y-0' : 'translate-y-full'
        }`}
      >
        <div className="mx-auto mb-4 h-1.5 w-10 rounded-full bg-[#0F172A]/15" />

        <div className="mb-6 flex items-center justify-between">
          <span className="flex items-center gap-1.5 rounded-full bg-[#0F172A]/5 px-3 py-1.5 text-xs font-medium text-[#0F172A]">
            <Clock size={13} />
            {time} in London
          </span>
          <button
            onClick={onClose}
            aria-label="Close menu"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-[#0F172A]/5 text-[#0F172A]"
          >
            <X size={18} />
          </button>
        </div>

        <ul className="mb-6 flex flex-col divide-y divide-[#0F172A]/10">
          {links.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                onClick={onClose}
                className="block py-3.5 font-display text-2xl font-medium text-[#0F172A]"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <RollButton variant="gold" href="#contact" className="w-full justify-center">
          Request Consultation
        </RollButton>
      </div>
    </div>
  )
}
