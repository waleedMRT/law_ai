import SectionBadge from './SectionBadge.jsx'
import RollButton from './RollButton.jsx'

export default function About() {
  return (
    <section id="about" className="bg-white py-24 sm:py-32">
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-14 px-6 sm:px-10 lg:grid-cols-2 lg:gap-20 lg:px-16">
        {/* Images */}
        <div className="relative order-2 lg:order-1">
          <div className="aspect-[4/5] w-full max-w-md overflow-hidden rounded-3xl">
            <img
              src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=1200&auto=format&fit=crop"
              alt="Professional lawyer working in a modern office"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="absolute -bottom-10 -right-6 aspect-[4/3] w-56 overflow-hidden rounded-2xl border-4 border-white shadow-[0_20px_50px_rgba(15,23,42,0.18)] sm:-right-10 sm:w-64">
            <img
              src="https://images.unsplash.com/photo-1573497491208-6b1acb260507?q=80&w=1000&auto=format&fit=crop"
              alt="Law office meeting with clients"
              className="h-full w-full object-cover"
            />
          </div>
        </div>

        {/* Copy */}
        <div className="order-1 lg:order-2">
          <SectionBadge number="1" label="About Our Firm" />

          <h2 className="font-display text-3xl font-medium leading-[1.15] text-[#0F172A] sm:text-5xl">
            Experienced legal professionals committed to protecting your interests.
          </h2>

          <p className="mt-6 max-w-lg text-base leading-relaxed text-[#0F172A]/70 sm:text-lg">
            We provide strategic legal guidance for individuals, businesses, and organizations through
            personalized representation, transparent communication, and practical solutions tailored to
            every client.
          </p>

          <div className="mt-9">
            <RollButton variant="gold" href="#contact">
              Learn More
            </RollButton>
          </div>
        </div>
      </div>
    </section>
  )
}
