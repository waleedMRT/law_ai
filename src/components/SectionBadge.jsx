export default function SectionBadge({ number, label }) {
  return (
    <div className="mb-6 inline-flex items-center gap-3 rounded-full border border-[#0F172A]/10 bg-white px-3 py-1.5">
      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#0F172A] text-[11px] font-semibold text-white">
        {number}
      </span>
      <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#0F172A]/70">
        {label}
      </span>
    </div>
  )
}
