import React from 'react';
import { ArrowLeft, Clock, Sun, Sunrise, Sunset, ShieldCheck, ArrowRight } from 'lucide-react';
import { shikaraConfig } from '../config/shikaraConfig';
import SectionHeader from '../components/SectionHeader';

export default function TimingsPage({ onNavigate }) {
  const whatsappUrl = `https://wa.me/${shikaraConfig.whatsappNumber}?text=${encodeURIComponent(
    'Hello AlleppeyShikara! I would like to check availability for a specific timing slot.'
  )}`;

  return (
    <div className="pt-28 sm:pt-36 pb-20 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto text-slate-900">
      
      {/* Back button */}
      <button
        type="button"
        onClick={() => onNavigate('/')}
        className="inline-flex items-center gap-2 text-xs font-bold text-[#163b2f] hover:text-emerald-700 mb-6 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Main Page</span>
      </button>

      {/* Page Title & H1 */}
      <SectionHeader
        align="left"
        as="h1"
        eyebrow="DAILY CRUISE SCHEDULE"
        title={
          <>
            Shikara Ride <span className="italic font-normal text-[#16A34A]">Timings</span> in Alleppey
          </>
        }
        subtitle="Breakdown of the 4 daily departure slots arranged with local boat owners from Finishing Point, Alleppey, Kerala."
        headingClassName="text-3xl sm:text-5xl lg:text-5xl"
        className="mb-10"
      />

      {/* 4 Timings Cards */}
      <div className="space-y-6 mb-12">
        {shikaraConfig.timeSlots.map((slot) => (
          <div key={slot.id} className="bg-white rounded-3xl p-6 sm:p-8 shadow-card border border-slate-200/90 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <div className="flex items-center gap-2.5 mb-2">
                <span className="text-xl sm:text-2xl font-extrabold text-[#163b2f] font-sans">
                  {slot.time}
                </span>
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-800 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full border border-emerald-200">
                  {slot.tag}
                </span>
              </div>
              <h3 className="text-lg font-bold font-serif text-[#004730] mb-1">
                {slot.label}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-xl">
                {slot.desc}
              </p>
            </div>

            <div className="flex-shrink-0 flex flex-col items-start md:items-end gap-1.5">
              <a
                href={`https://wa.me/${shikaraConfig.whatsappNumber}?text=${encodeURIComponent(
                  `Hello Alleppey Shikara! I would like to book the ${slot.label} slot. Please let me know if it is available.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#163b2f] hover:bg-[#0f2921] text-white text-xs font-bold transition-all shadow-sm"
              >
                <span>Reserve {slot.time}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
              <span className="text-[10px] text-slate-500">
                {shikaraConfig.operatorDisclosure}{' '}
                <a
                  href="/booking-policy"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/booking-policy');
                  }}
                  className="underline text-[#163b2f]"
                >
                  Policy
                </a>
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Tips section */}
      <div className="bg-slate-50 border border-slate-200 rounded-3xl p-7 sm:p-9 text-slate-700">
        <h2 className="text-xl sm:text-2xl font-bold font-serif text-[#004730] mb-3">
          Local Boatman Tips for Best Timings:
        </h2>
        <ul className="space-y-3 text-xs sm:text-sm leading-relaxed">
          <li>• <strong>Sunrise (6:00 AM):</strong> Morning mist, calm waters, and birdwatching with quieter canals.</li>
          <li>• <strong>Sunset (3:30 PM):</strong> Cooler evening breeze and golden hour reflections over Vembanad Lake.</li>
          <li>• <strong>Midday (12:00 PM):</strong> Suited for a daytime canal ride or optional lakeside lunch stop (paid directly at the eatery).</li>
        </ul>
      </div>

    </div>
  );
}
