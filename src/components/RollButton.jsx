import { ArrowUpRight } from 'lucide-react'

const variants = {
  navy: 'bg-[#0F172A] text-white',
  gold: 'bg-[#C9A227] text-[#0F172A]',
}

// Pill CTA button: two-line text roll on hover + a 45deg-rotating arrow.
export default function RollButton({ children, variant = 'navy', className = '', onClick, href }) {
  const Comp = href ? 'a' : 'button'

  return (
    <Comp
      href={href}
      onClick={onClick}
      className={`group inline-flex items-center gap-3 rounded-full pl-6 pr-2 py-2 text-sm font-medium tracking-wide transition-transform duration-300 hover:scale-[1.02] active:scale-[0.98] ${variants[variant]} ${className}`}
    >
      <span className="text-roll">
        <span>{children}</span>
        <span className="text-roll-bottom">{children}</span>
      </span>
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/15 transition-transform duration-300 ease-out group-hover:rotate-45">
        <ArrowUpRight size={18} strokeWidth={2} />
      </span>
    </Comp>
  )
}
