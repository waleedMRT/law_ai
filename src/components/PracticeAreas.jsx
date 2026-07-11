import { ArrowRight } from 'lucide-react'
import SectionBadge from './SectionBadge.jsx'

const CARDS = [
  {
    title: 'Corporate & Civil Law',
    description:
      'Providing effective legal representation in civil, commercial, and corporate matters with a focus on achieving the best outcomes for our clients.',
    image:
      'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?q=80&w=1400&auto=format&fit=crop',
    label: 'Learn More',
    buttonVariant: 'white',
  },
  {
    title: 'Family & Personal Law',
    description:
      'Professional legal advice for families, individuals, and businesses with personalized attention to every case.',
    image:
      'https://images.unsplash.com/photo-1573497491208-6b1acb260507?q=80&w=1400&auto=format&fit=crop',
    label: 'View Services',
    buttonVariant: 'dark',
  },
]

function ExpandingButton({ label, variant }) {
  const isWhite = variant === 'white'

  return (
    <div
      className={`flex items-center gap-2 overflow-hidden rounded-full py-2 pl-2 pr-2 transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:pl-5 group-hover:pr-2 ${
        isWhite ? 'bg-white text-[#0F172A]' : 'bg-[#0F172A] text-white'
      }`}
    >
      <span className="max-w-0 overflow-hidden whitespace-nowrap text-sm font-medium opacity-0 transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:max-w-[160px] group-hover:opacity-100">
        {label}
      </span>
      <span
        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:rotate-45 ${
          isWhite ? 'bg-[#0F172A]/5' : 'bg-white/10'
        }`}
      >
        <ArrowRight size={16} />
      </span>
    </div>
  )
}

function PracticeCard({ card }) {
  return (
    <div className="group relative aspect-[4/5] w-full overflow-hidden rounded-3xl sm:aspect-[16/11] lg:aspect-[4/5]">
      <img
        src={card.image}
        alt={card.title}
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/90 via-[#0F172A]/20 to-transparent" />

      <div className="relative flex h-full flex-col justify-end p-7 sm:p-9">
        <h3 className="font-display text-2xl font-medium text-white sm:text-3xl">{card.title}</h3>
        <p className="mt-3 max-w-sm text-sm leading-relaxed text-white/75">{card.description}</p>

        <div className="mt-6">
          <ExpandingButton label={card.label} variant={card.buttonVariant} />
        </div>
      </div>
    </div>
  )
}

export default function PracticeAreas() {
  return (
    <section id="practice-areas" className="bg-[#F5F5F5] py-24 sm:py-32">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-16">
        <div className="max-w-2xl">
          <SectionBadge number="2" label="Legal Services" />
          <h2 className="font-display text-3xl font-medium leading-[1.15] text-[#0F172A] sm:text-5xl">
            Practice Areas
          </h2>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2">
          {CARDS.map((card) => (
            <PracticeCard key={card.title} card={card} />
          ))}
        </div>
      </div>
    </section>
  )
}
