import React from 'react';
import { Link } from 'react-router-dom';
import { HeartPulse, UtensilsCrossed, Wrench, ArrowRight, CheckCircle2, ShieldCheck } from 'lucide-react';
import useScrollReveal from '../../hooks/useScrollReveal';

const ADS = [
  {
    id: 'nursing',
    title: 'Nursing Opportunities',
    sub: 'Healthcare & Clinical Care',
    image: 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&q=80&w=800',
    desc: 'Openings for B.Sc. and GNM qualified nurses in German hospitals and medical centres with full qualification recognition (Anerkennung) and language preparation support.',
    points: [
      'GNM & B.Sc. Registered Nurses',
      'Hospital & clinic networks across Germany',
      'Structured B1/B2 German guidance',
      'Long-term EU career progression',
    ],
    badge: 'High Healthcare Demand',
    buttonVariant: 'red',
    icon: HeartPulse,
    route: '/jobs/nursing#nursing-form',
  },
  {
    id: 'chef',
    title: 'Chef Opportunities',
    sub: 'Hospitality & Culinary Arts',
    image: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&q=80&w=800',
    desc: 'Positions for professional specialty chefs and culinary specialists in established German restaurants, hotel dining rooms, and European hospitality establishments.',
    points: [
      'Indian, Continental & Multi-cuisine chefs',
      'Full-time German restaurant contracts',
      'Employer work permit support',
      'Competitive industry salary scale',
    ],
    badge: 'Active Culinary Placements',
    buttonVariant: 'yellow',
    icon: UtensilsCrossed,
    route: '/jobs/chef#chef-form',
  },
  {
    id: 'engineering',
    title: 'Other Opportunities',
    sub: 'Engineering & Technology',
    image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&q=80&w=800',
    desc: 'Technical career pathways for Mechanical, Electrical, Mechatronics, Automotive, and IT Engineers seeking fast-track employment under the EU Blue Card.',
    points: [
      'Mechanical, Electrical & Mechatronics',
      'IT, DevOps & Software Engineering',
      'Fast-track EU Blue Card eligibility',
      'German industrial hubs & tech parks',
    ],
    badge: 'Skilled Tech Pathways',
    buttonVariant: 'red',
    icon: Wrench,
    route: '/jobs/engineering#engineering-form',
  },
];

export const JobAdvertisements = () => {
  const ref = useScrollReveal({ stagger: true, staggerMs: 120 });

  return (
    <section ref={ref} style={{ background: '#FFFFFF', padding: '92px 0' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section header */}
        <div className="text-center max-w-3xl mx-auto mb-14 reveal">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold text-[#111111] bg-[#FFC928] shadow-sm mb-6">
            <ShieldCheck className="w-3.5 h-3.5 text-[#111111]" />
            GLOBALFLY Overseas Recruitment — Three Core Germany Pathways
          </div>

          <h2
            className="font-display font-black text-4xl sm:text-5xl lg:text-6xl leading-[1.08] tracking-tight mb-4"
            style={{ color: '#111111' }}
          >
            Build Your Career in
            <span className="block uppercase mt-1" style={{ color: '#D40511' }}>
              Germany
            </span>
          </h2>

          <span className="tricolor-bar mx-auto mb-6" />

          <p className="text-base sm:text-lg leading-relaxed" style={{ color: '#4B5563' }}>
            Select your professional sector below to open the dedicated contact form and connect
            directly with our German recruitment consultants.
          </p>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {ADS.map((ad, idx) => {
            const Icon = ad.icon;
            const isYellow = ad.buttonVariant === 'yellow';
            return (
              <div
                key={ad.id}
                className="reveal group bg-white rounded-3xl border border-gray-200/80 shadow-[0_12px_36px_rgba(17,17,17,0.07)] hover:shadow-[0_22px_50px_rgba(17,17,17,0.12)] hover:-translate-y-1.5 transition-all duration-300 overflow-hidden flex flex-col"
                style={{ transitionDelay: `${idx * 0.12}s` }}
              >
                {/* Card image */}
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={ad.image}
                    alt={ad.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div
                    className="absolute inset-0"
                    style={{ background: 'linear-gradient(to top, rgba(17,17,17,0.68) 0%, transparent 55%)' }}
                  />
                  {/* Sub-category badge */}
                  <div className="absolute top-4 left-4">
                    <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold bg-white/95 text-[#111111] shadow-sm backdrop-blur-sm">
                      <Icon className="w-3.5 h-3.5 text-[#D40511]" />
                      {ad.sub}
                    </span>
                  </div>
                  <div className="absolute top-4 right-4">
                    <span className="px-3 py-1 rounded-full text-[11px] font-bold bg-[#2563EB] text-white shadow-sm">
                      Germany
                    </span>
                  </div>
                  {/* Badge bottom */}
                  <div className="absolute bottom-4 left-4">
                    <span className="px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wide bg-[#FFC928] text-[#111111] shadow-sm">
                      {ad.badge}
                    </span>
                  </div>
                </div>

                {/* Card body */}
                <div className="p-6 flex flex-col flex-grow">
                  <h3 className="font-display font-black text-2xl mb-2.5 text-[#111111] transition-colors group-hover:text-[#D40511]">
                    {ad.title}
                    {ad.id === 'engineering' && (
                      <span className="block text-xs font-semibold mt-1 text-gray-500">
                        (Engineering &amp; Technical Opportunities)
                      </span>
                    )}
                  </h3>
                  <p className="text-sm leading-relaxed mb-5 text-gray-600">
                    {ad.desc}
                  </p>
                  <ul className="space-y-2.5 mb-7 flex-grow border-t border-gray-100 pt-4">
                    {ad.points.map((pt, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 flex-shrink-0 mt-0.5 text-[#D40511]" />
                        <span className="text-xs font-medium text-gray-700">{pt}</span>
                      </li>
                    ))}
                  </ul>
                  <Link to={ad.route} className="block mt-auto w-full">
                    <button
                      className={`w-full inline-flex items-center justify-center gap-2 rounded-full font-display font-bold text-sm px-6 py-3 transition-all duration-200 hover:-translate-y-0.5 shadow-sm ${
                        isYellow
                          ? 'bg-[#FFC928] hover:bg-[#E6B400] text-[#111111]'
                          : 'bg-[#D40511] hover:bg-[#B8040E] text-white'
                      }`}
                    >
                      Enquire Now <ArrowRight className="w-4 h-4" />
                    </button>
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default JobAdvertisements;
