import React from 'react';
import { UserCheck, Lock, Compass } from 'lucide-react';
import { shikaraConfig } from '../config/shikaraConfig';
import SectionHeader from './SectionHeader';

export default function WhyChooseUs() {
  const icons = [UserCheck, Lock, Compass];

  return (
    <section id="why-us" className="py-8 sm:py-12 px-4 sm:px-6 lg:px-8 max-w-[1360px] mx-auto scroll-mt-20">

      {/* Section Header */}
      <SectionHeader
        eyebrow="LOCAL BOOKING SERVICE"
        title={
          <>
            Why Book With <span className="italic font-normal text-[#16A34A]">Alleppey Shikara?</span>
          </>
        }
        subtitle="Alleppey Shikara is a local booking service. We arrange private Shikara rides operated by local boat owners in Alleppey."
        className="mb-6 sm:mb-8"
      />

      {/* 3 Pillars Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {shikaraConfig.whyChooseUs.map((pillar, idx) => {
          const IconComponent = icons[idx];
          return (
            <div
              key={pillar.title}
              className="bg-white rounded-3xl p-7 sm:p-8 shadow-card border border-slate-200/90 flex flex-col justify-between hover:-translate-y-1 transition-all duration-300"
            >
              <div>
                <div className="w-12 h-12 rounded-2xl bg-[#163b2f]/10 text-[#163b2f] flex items-center justify-center mb-6">
                  <IconComponent className="w-6 h-6" />
                </div>
                <span className="text-xs font-bold text-emerald-700 uppercase tracking-wider block mb-1">
                  {pillar.subtitle}
                </span>
                <h3 className="text-xl font-bold text-[#004730] font-serif tracking-tight mb-3">
                  {pillar.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed font-normal">
                  {pillar.desc}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center gap-2 text-xs font-semibold text-[#163b2f]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#163b2f]" />
                <span>Rides operated by local boat owners</span>
              </div>
            </div>
          );
        })}
      </div>

    </section>
  );
}
