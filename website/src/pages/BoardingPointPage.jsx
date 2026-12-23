import React from 'react';
import {
  ArrowLeft,
  MapPin,
  Train,
  Plane,
  Bus,
  Car,
  Accessibility,
  ShieldCheck,
  Navigation,
  Phone,
  Clock,
} from 'lucide-react';
import { shikaraConfig } from '../config/shikaraConfig';
import SectionHeader from '../components/SectionHeader';

export default function BoardingPointPage({ onNavigate }) {
  const whatsappUrl = `https://wa.me/${shikaraConfig.whatsappNumber}?text=${encodeURIComponent(
    'Hello Alleppey Shikara! Please share directions and availability for Finishing Point, Alleppey, Kerala.'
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

      {/* Header & H1 */}
      <SectionHeader
        align="left"
        as="h1"
        eyebrow="DEPARTURE JETTY & DIRECTIONS"
        title={
          <>
            Alleppey Shikara <span className="italic font-normal text-[#16A34A]">Boarding Point</span>
          </>
        }
        subtitle={`Private Shikara rides arranged through Alleppey Shikara depart from ${shikaraConfig.jettyAddress}.`}
        headingClassName="text-3xl sm:text-5xl lg:text-5xl"
        className="mb-10"
      />

      {/* Exact Address & Landmark Box */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-card border border-slate-200/90 mb-8">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-5 pb-6 border-b border-slate-100">
          <div className="space-y-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#16A34A]">
              <MapPin className="w-4 h-4" />
              <span>Official Departure Stand</span>
            </span>
            <h2 className="text-xl sm:text-2xl font-bold font-serif text-[#004730]">
              {shikaraConfig.jettyAddress}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              {shikaraConfig.businessDescription}
            </p>
            <p className="text-xs text-slate-500">
              Exact meeting location pin is shared via WhatsApp after your ₹1,000 advance confirms the booking.
            </p>
          </div>

          <a
            href={shikaraConfig.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#163b2f] hover:bg-[#0f2921] text-white text-xs sm:text-sm font-bold shadow-sm transition-all shrink-0"
          >
            <Navigation className="w-4 h-4" />
            <span>Open in Google Maps</span>
          </a>
        </div>

        {/* On-Site Jetty Facilities */}
        <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400 mt-6 mb-4">
          Facilities at Punnamada Jetty
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm text-slate-700">
          <div className="flex items-start gap-2.5 p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80">
            <Car className="w-4 h-4 text-[#16A34A] shrink-0 mt-0.5" />
            <span>Dedicated parking for private cars and buses right at the jetty.</span>
          </div>
          <div className="flex items-start gap-2.5 p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80">
            <Accessibility className="w-4 h-4 text-[#16A34A] shrink-0 mt-0.5" />
            <span>Direct boat ramp access, step-free jetty boarding, clean waiting lounges, and restrooms.</span>
          </div>
          <div className="flex items-start gap-2.5 p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80">
            <ShieldCheck className="w-4 h-4 text-[#16A34A] shrink-0 mt-0.5" />
            <span>{shikaraConfig.operatorDisclosure} Life jackets are provided onboard.</span>
          </div>
          <div className="flex items-start gap-2.5 p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80">
            <Clock className="w-4 h-4 text-[#16A34A] shrink-0 mt-0.5" />
            <span>Balance is paid {shikaraConfig.pricing.balancePaymentText}.</span>
          </div>
        </div>
      </div>

      {/* Distances & How to Reach */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-card border border-slate-200/90 mb-8">
        <h2 className="text-xl sm:text-2xl font-bold font-serif text-[#004730] mb-5">
          How to Reach Punnamada Boarding Jetty
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm text-slate-600">
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80">
            <div className="flex items-center gap-2 font-bold text-slate-900 mb-1.5">
              <Bus className="w-4 h-4 text-[#16A34A]" />
              <span>From Alappuzha KSRTC Bus Stand</span>
            </div>
            <p className="leading-relaxed">
              Approx. 3 km to 3.5 km (8 to 10 minutes). Auto-rickshaws, taxis, and ride apps reach the jetty easily.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80">
            <div className="flex items-center gap-2 font-bold text-slate-900 mb-1.5">
              <Train className="w-4 h-4 text-[#16A34A]" />
              <span>From Alleppey Railway Station (ALLP)</span>
            </div>
            <p className="leading-relaxed">
              Approx. 5.5 km to 6 km (about 15 minutes by auto-rickshaw or taxi, approx. ₹120 – ₹150 by auto).
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80">
            <div className="flex items-center gap-2 font-bold text-slate-900 mb-1.5">
              <Car className="w-4 h-4 text-[#16A34A]" />
              <span>From Fort Kochi / Ernakulam</span>
            </div>
            <p className="leading-relaxed">
              Approx. 55 km (~1 hour 30 mins via coastal NH 66 highway), or 50 to 70 minutes by express train from Ernakulam Junction (ERS).
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80">
            <div className="flex items-center gap-2 font-bold text-slate-900 mb-1.5">
              <Plane className="w-4 h-4 text-[#16A34A]" />
              <span>From Cochin International Airport (COK)</span>
            </div>
            <p className="leading-relaxed">
              Approx. 85 km south via NH 66 (around 2 to 2.5 hours by taxi or rental car).
            </p>
          </div>
        </div>
      </div>

      {/* Daily Departures & Quick Links */}
      <div className="bg-slate-50 border border-slate-200 rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
        <div>
          <h2 className="text-lg sm:text-xl font-bold font-serif text-[#004730]">
            Daily Departures from Punnamada Jetty
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 mt-1">
            Slots depart at 6:00 AM, 9:00 AM, 12:00 PM, and 3:30 PM (Sunset). 2h (₹2,000), 3h (₹3,000), and 4h (₹4,000) private rides available daily.
          </p>
          <div className="mt-3 flex flex-wrap gap-3 text-xs font-bold text-[#163b2f]">
            <a
              href="/shikara-ride-price"
              onClick={(e) => { e.preventDefault(); onNavigate('/shikara-ride-price'); }}
              className="underline hover:text-emerald-700"
            >
              View Boat Prices
            </a>
            <a
              href="/shikara-ride-timings"
              onClick={(e) => { e.preventDefault(); onNavigate('/shikara-ride-timings'); }}
              className="underline hover:text-emerald-700"
            >
              Check Departure Timings
            </a>
            <a
              href="/shikara-routes"
              onClick={(e) => { e.preventDefault(); onNavigate('/shikara-routes'); }}
              className="underline hover:text-emerald-700"
            >
              View 13 Route Stops
            </a>
          </div>
        </div>

        <div className="flex flex-col sm:items-end gap-2 shrink-0">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#25D366] hover:bg-[#20ba5a] text-white font-bold text-xs sm:text-sm shadow-md transition-all"
          >
            <span>Book on WhatsApp</span>
          </a>
          <a
            href={`tel:${shikaraConfig.phoneNumberClean}`}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-700 hover:text-[#163b2f]"
          >
            <Phone className="w-3.5 h-3.5" />
            <span>Phone: {shikaraConfig.phoneFormatted}</span>
          </a>
          <span className="text-[11px] text-slate-500 text-right">
            {shikaraConfig.operatorDisclosure}{' '}
            <a
              href="/booking-policy"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/booking-policy');
              }}
              className="underline text-[#163b2f] font-semibold"
            >
              Booking, Cancellation &amp; Refund Policy
            </a>
          </span>
        </div>
      </div>
    </div>
  );
}
