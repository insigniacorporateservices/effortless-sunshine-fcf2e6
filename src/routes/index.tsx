import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/')({
  component: InsigniaHome,
})

const services = [
  {
    icon: '🤝',
    title: 'Meetings',
    description:
      'Seamlessly planned corporate meetings tailored to your objectives — from boardroom sessions to large-scale town halls. We handle every detail so you can focus on outcomes.',
  },
  {
    icon: '✈️',
    title: 'Incentive Trips',
    description:
      'Rewarding your top performers deserves an extraordinary experience. We curate bespoke incentive travel programmes that inspire, motivate and leave lasting impressions.',
  },
  {
    icon: '🎤',
    title: 'Conferences',
    description:
      'From intimate leadership summits to national industry conferences, we design and deliver events that project your brand and engage your audience.',
  },
  {
    icon: '🎉',
    title: 'Events',
    description:
      'Product launches, award ceremonies, team-building retreats, gala dinners — our creative team brings vision to life with flawless execution.',
  },
  {
    icon: '🎁',
    title: 'Corporate Gifts',
    description:
      'Thoughtfully curated corporate gift solutions that reflect your brand values. Personalised gifting at scale, delivered on time, every time.',
  },
  {
    icon: '🎟️',
    title: 'Vouchers',
    description:
      'Flexible corporate voucher programmes for employee rewards, client appreciation and channel partner incentives — driving engagement and loyalty.',
  },
]

const stats = [
  { value: '10+', label: 'Years of Experience' },
  { value: '500+', label: 'Events Executed' },
  { value: '200+', label: 'Corporate Clients' },
  { value: '50+', label: 'Hotel Tie-Ups' },
]

const whyUs = [
  {
    icon: '🏆',
    heading: 'Trusted by Leading Corporates',
    body: "Strong, enduring relationships with India's most respected corporate brands, built over a decade of delivering results.",
  },
  {
    icon: '🏨',
    heading: 'Extensive Hotel Network',
    body: 'Exclusive tie-ups with all major hotel and resort groups across India ensure competitive rates and priority access for our clients.',
  },
  {
    icon: '🎯',
    heading: 'End-to-End Management',
    body: 'A single dedicated team handles everything — venue sourcing, logistics, production, branding and on-ground coordination.',
  },
  {
    icon: '💡',
    heading: 'Creative & Customised',
    body: 'No two events are the same. Every programme is designed ground-up to reflect your brand identity and business goals.',
  },
]

function NavLink({ href, label }: { href: string; label: string }) {
  return (
    <a href={href} className="text-sm font-medium text-white/90 hover:text-amber-300 transition-colors">
      {label}
    </a>
  )
}

export default function InsigniaHome() {
  return (
    <div className="min-h-screen bg-white">
      {/* ── Navigation ─────────────────────────────────────── */}
      <header
        style={{ background: 'var(--navy)' }}
        className="sticky top-0 z-50 shadow-lg"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo + name */}
            <div className="flex items-center gap-3">
              <img
                src="/insignia-logo.png"
                alt="Insignia Corporate Services Logo"
                className="h-10 w-auto"
              />
              <div>
                <div
                  className="text-base font-bold leading-tight tracking-wide"
                  style={{ color: 'var(--gold-light)', fontFamily: 'Playfair Display, serif' }}
                >
                  Insignia
                </div>
                <div className="text-xs text-white/70 tracking-widest uppercase leading-tight">
                  Corporate Services
                </div>
              </div>
            </div>

            {/* Desktop nav */}
            <nav className="hidden md:flex items-center gap-8">
              <NavLink href="#services" label="Services" />
              <NavLink href="#about" label="About" />
              <NavLink href="#why-us" label="Why Us" />
              <NavLink href="#contact" label="Contact" />
              <a
                href="#contact"
                className="btn-gold px-5 py-2 rounded-full text-sm"
              >
                Get in Touch
              </a>
            </nav>

            {/* Mobile hamburger placeholder */}
            <a
              href="#contact"
              className="md:hidden btn-gold px-4 py-2 rounded-full text-sm"
            >
              Contact
            </a>
          </div>
        </div>
      </header>

      {/* ── Hero ───────────────────────────────────────────── */}
      <section
        className="relative min-h-[92vh] flex items-center justify-center overflow-hidden"
        style={{
          background: `linear-gradient(135deg, #0d1b3e 0%, #1a2d5a 50%, #2c1a00 100%)`,
        }}
      >
        {/* Decorative gold circles */}
        <div
          className="absolute -top-32 -right-32 w-96 h-96 rounded-full opacity-10"
          style={{ background: 'radial-gradient(circle, var(--gold-light), transparent)' }}
        />
        <div
          className="absolute -bottom-24 -left-24 w-72 h-72 rounded-full opacity-10"
          style={{ background: 'radial-gradient(circle, var(--gold), transparent)' }}
        />

        <div className="relative z-10 text-center px-4 sm:px-8 max-w-4xl mx-auto">
          <img
            src="/insignia-logo.png"
            alt="Insignia"
            className="h-24 w-auto mx-auto mb-8 drop-shadow-2xl"
          />
          <p
            className="text-sm font-semibold tracking-[0.35em] uppercase mb-4"
            style={{ color: 'var(--gold)' }}
          >
            Meetings · Incentives · Conferences · Events
          </p>
          <h1
            className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6"
          >
            Creating Extraordinary{' '}
            <span style={{ color: 'var(--gold-light)' }}>Corporate Experiences</span>
          </h1>
          <p className="text-lg sm:text-xl text-white/75 leading-relaxed mb-10 max-w-2xl mx-auto">
            With over 10 years of expertise and deep relationships across India's leading
            corporates and hospitality groups, Insignia Corporate Services delivers MICE
            solutions that inspire, engage and deliver results.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#services"
              className="btn-gold px-8 py-4 rounded-full text-base font-semibold shadow-lg"
            >
              Explore Our Services
            </a>
            <a
              href="#contact"
              className="px-8 py-4 rounded-full text-base font-semibold border-2 border-white/40 text-white hover:border-amber-300 hover:text-amber-300 transition-all"
            >
              Get a Quote
            </a>
          </div>
        </div>
      </section>

      {/* ── Stats Bar ──────────────────────────────────────── */}
      <section style={{ background: 'var(--gold)' }} className="py-8">
        <div className="max-w-5xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {stats.map((s) => (
              <div key={s.label}>
                <div className="text-3xl font-bold text-white" style={{ fontFamily: 'Playfair Display, serif' }}>
                  {s.value}
                </div>
                <div className="text-sm font-medium text-white/85 mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Services ───────────────────────────────────────── */}
      <section id="services" className="py-24 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-sm font-semibold tracking-widest uppercase mb-3" style={{ color: 'var(--gold)' }}>
              What We Do
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4" style={{ color: 'var(--navy)' }}>
              Our MICE Services
            </h2>
            <div className="section-divider mb-6" />
            <p className="text-gray-600 max-w-xl mx-auto leading-relaxed">
              A comprehensive suite of corporate event services, delivered with precision and creativity.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((svc) => (
              <div
                key={svc.title}
                className="service-card bg-white rounded-2xl p-8 shadow-sm border border-gray-100"
              >
                <div className="text-4xl mb-5">{svc.icon}</div>
                <h3
                  className="text-xl font-bold mb-3"
                  style={{ color: 'var(--navy)' }}
                >
                  {svc.title}
                </h3>
                <p className="text-gray-600 leading-relaxed text-sm">{svc.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── About ──────────────────────────────────────────── */}
      <section id="about" className="py-24 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            {/* Text */}
            <div>
              <p className="text-sm font-semibold tracking-widest uppercase mb-3" style={{ color: 'var(--gold)' }}>
                About Us
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold mb-4" style={{ color: 'var(--navy)' }}>
                A Decade of Corporate Excellence
              </h2>
              <div className="section-divider mb-8" style={{ margin: '0 0 2rem 0' }} />
              <p className="text-gray-700 leading-relaxed mb-5">
                Insignia Corporate Services is a Kochi-based MICE company with over{' '}
                <strong>10 years of industry experience</strong>. We have built a reputation
                for flawlessly executed corporate events, incentive programmes, and gifting
                solutions that leave a lasting impression on attendees and stakeholders alike.
              </p>
              <p className="text-gray-700 leading-relaxed mb-5">
                Our strong and trusted relationships with India's leading corporates have been
                cultivated through consistent delivery, transparency, and an unwavering
                commitment to quality. This network gives our clients a distinct advantage in
                planning and execution.
              </p>
              <p className="text-gray-700 leading-relaxed">
                We maintain exclusive tie-ups with all major hotel and resort groups across
                India, ensuring our clients get the best venues, rates, and service levels —
                regardless of destination.
              </p>
            </div>

            {/* Visual card */}
            <div
              className="rounded-3xl p-10 text-white relative overflow-hidden"
              style={{ background: 'linear-gradient(135deg, var(--navy) 0%, var(--navy-light) 100%)' }}
            >
              <div
                className="absolute top-0 right-0 w-48 h-48 rounded-full opacity-10"
                style={{ background: 'radial-gradient(circle, var(--gold-light), transparent)', transform: 'translate(30%, -30%)' }}
              />
              <img
                src="/insignia-logo.png"
                alt="Insignia"
                className="h-20 w-auto mb-8 opacity-90"
              />
              <h3 className="text-2xl font-bold mb-6" style={{ color: 'var(--gold-light)' }}>
                Insignia Corporate Services
              </h3>
              <ul className="space-y-3 text-white/85 text-sm">
                {[
                  '10+ Years of MICE Expertise',
                  'Trusted by 200+ Leading Corporates',
                  'Tie-ups with All Major Hotel Groups',
                  'Pan-India Event Delivery Capability',
                  'Creative, Custom-Designed Programmes',
                  'End-to-End Logistics Management',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span style={{ color: 'var(--gold)' }} className="mt-0.5 text-base">✦</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ── Why Choose Us ──────────────────────────────────── */}
      <section id="why-us" className="py-24 px-4" style={{ background: 'var(--navy)' }}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-sm font-semibold tracking-widest uppercase mb-3" style={{ color: 'var(--gold)' }}>
              Our Edge
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-white">
              Why Choose Insignia?
            </h2>
            <div className="section-divider mb-6" />
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {whyUs.map((item) => (
              <div
                key={item.heading}
                className="text-center p-6 rounded-2xl border border-white/10 bg-white/5 hover:bg-white/10 transition-all"
              >
                <div className="text-4xl mb-4">{item.icon}</div>
                <h3 className="text-base font-bold mb-3" style={{ color: 'var(--gold-light)' }}>
                  {item.heading}
                </h3>
                <p className="text-white/65 text-sm leading-relaxed">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Contact ────────────────────────────────────────── */}
      <section id="contact" className="py-24 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-sm font-semibold tracking-widest uppercase mb-3" style={{ color: 'var(--gold)' }}>
              Connect With Us
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4" style={{ color: 'var(--navy)' }}>
              Get in Touch
            </h2>
            <div className="section-divider mb-6" />
            <p className="text-gray-600 max-w-md mx-auto">
              Ready to plan your next corporate event? Our team is here to help turn your vision into reality.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact details */}
            <div className="space-y-8">
              <h3 className="text-xl font-bold" style={{ color: 'var(--navy)' }}>Contact Information</h3>

              {[
                {
                  icon: '📍',
                  label: 'Address',
                  content: '46/804E, Savitha Road, Vennala PO,\nKochi – 682028, Kerala, India',
                },
                {
                  icon: '📞',
                  label: 'Phone',
                  content: '+91 81299 53298',
                  href: 'tel:+918129953298',
                },
                {
                  icon: '✉️',
                  label: 'Email',
                  content: 'insigniacorporateservices@gmail.com',
                  href: 'mailto:insigniacorporateservices@gmail.com',
                },
                {
                  icon: '🌐',
                  label: 'Website',
                  content: 'www.insigniacorporateservices.in',
                  href: 'http://www.insigniacorporateservices.in',
                },
              ].map((item) => (
                <div key={item.label} className="flex gap-4">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center text-xl flex-shrink-0"
                    style={{ background: 'rgba(201,168,76,0.12)' }}
                  >
                    {item.icon}
                  </div>
                  <div>
                    <div className="text-xs font-semibold tracking-widest uppercase text-gray-400 mb-1">
                      {item.label}
                    </div>
                    {item.href ? (
                      <a
                        href={item.href}
                        className="text-gray-800 font-medium hover:underline whitespace-pre-line"
                        style={{ color: 'var(--navy)' }}
                      >
                        {item.content}
                      </a>
                    ) : (
                      <p className="text-gray-800 font-medium whitespace-pre-line" style={{ color: 'var(--navy)' }}>
                        {item.content}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Contact form */}
            <div
              className="rounded-2xl p-8 shadow-sm border border-gray-100 bg-white"
            >
              <h3 className="text-xl font-bold mb-6" style={{ color: 'var(--navy)' }}>
                Send Us a Message
              </h3>
              <form
                name="contact"
                method="POST"
                data-netlify="true"
                className="space-y-5"
              >
                <input type="hidden" name="form-name" value="contact" />
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">
                      Your Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      placeholder="John Smith"
                      className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">
                      Company
                    </label>
                    <input
                      type="text"
                      name="company"
                      placeholder="Your Company"
                      className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    placeholder="you@company.com"
                    className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">
                    Service Interested In
                  </label>
                  <select
                    name="service"
                    className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent bg-white"
                  >
                    <option value="">Select a service...</option>
                    <option>Meetings</option>
                    <option>Incentive Trips</option>
                    <option>Conferences</option>
                    <option>Events</option>
                    <option>Corporate Gifts</option>
                    <option>Vouchers</option>
                    <option>Multiple / General Enquiry</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">
                    Message
                  </label>
                  <textarea
                    name="message"
                    rows={4}
                    placeholder="Tell us about your requirements..."
                    className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent resize-none"
                  />
                </div>
                <button type="submit" className="btn-gold w-full py-3 rounded-lg text-sm font-semibold">
                  Send Enquiry
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* ── Footer ─────────────────────────────────────────── */}
      <footer style={{ background: 'var(--navy)' }} className="py-10 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <img src="/insignia-logo.png" alt="Insignia" className="h-10 w-auto opacity-90" />
              <div>
                <div
                  className="text-base font-bold"
                  style={{ color: 'var(--gold-light)', fontFamily: 'Playfair Display, serif' }}
                >
                  Insignia Corporate Services
                </div>
                <div className="text-xs text-white/50">Kochi · Kerala · India</div>
              </div>
            </div>

            <div className="flex flex-wrap justify-center gap-6 text-sm text-white/60">
              {['Services', 'About', 'Why Us', 'Contact'].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase().replace(' ', '-')}`}
                  className="hover:text-amber-300 transition-colors"
                >
                  {item}
                </a>
              ))}
            </div>

            <div className="text-xs text-white/40 text-center">
              © {new Date().getFullYear()} Insignia Corporate Services. All rights reserved.
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
