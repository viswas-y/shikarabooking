import React from 'react';
import { ArrowRight } from 'lucide-react';
import { shikaraConfig } from '../config/shikaraConfig';
import SectionHeader from './SectionHeader';

export default function HowBookingWorks({ onBookNowClick, onNavigate }) {
  return (
    <section id="how-it-works" className="py-8 sm:py-12 px-4 sm:px-6 lg:px-8 max-w-[1360px] mx-auto scroll-mt-20">
      
      {/* Section Header */}
      <SectionHeader
        eyebrow="SIMPLE 4-STEP RESERVATION"
        title={
          <>
            How Booking Works <br />
            <span className="italic font-normal text-[#16A34A] text-2xl sm:text-3xl lg:text-[2.15rem]">Direct on WhatsApp • Pay Balance at Jetty</span>
          </>
        }
        subtitle="Message on WhatsApp or call to check slot availability and arrange a ride operated by local boat owners."
        className="mb-6 sm:mb-8"
      />

      {/* 4 Steps Horizontal / Responsive Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {shikaraConfig.bookingSteps.map((step, idx) => (
          <div
            key={step.step}
            className="bg-white rounded-3xl p-6 sm:p-7 shadow-card border border-slate-200/90 relative flex flex-col justify-between"
          >
            <div>
              {/* Step Number Badge */}
              <div className="w-10 h-10 rounded-2xl bg-[#163b2f] text-white font-mono font-bold text-sm flex items-center justify-center mb-5 shadow-sm">
                {step.step}
              </div>
              <h3 className="text-lg font-bold text-[#004730] font-serif tracking-tight mb-2">
                {step.title}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                {step.desc}
              </p>
            </div>

            <div className="mt-6 pt-3 border-t border-slate-100 text-[11px] font-semibold text-slate-400">
              {idx === 0 && '2h, 3h or 4h'}
              {idx === 1 && 'WhatsApp / Phone'}
              {idx === 2 && 'UPI Advance'}
              {idx === 3 && 'Finishing Point, Alleppey'}
            </div>
          </div>
        ))}
      </div>

      {/* Bottom CTA trigger + Operator & Policy Disclosure */}
      <div className="mt-10 text-center space-y-2.5">
        <a
          href="#booking-widget"
          onClick={onBookNowClick}
          className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-[#163b2f] hover:bg-[#0f2921] text-white font-bold text-sm shadow-md transition-all hover:scale-105 active:scale-95"
        >
          <span>Calculate Price &amp; Reserve Now</span>
          <ArrowRight className="w-4 h-4" />
        </a>
        <p className="text-xs text-slate-500">
          {shikaraConfig.operatorDisclosure}{' '}
          <a
            href="/booking-policy"
            onClick={(e) => {
              if (onNavigate) {
                e.preventDefault();
                onNavigate('/booking-policy');
              }
            }}
            className="font-semibold text-[#163b2f] underline hover:text-emerald-700"
          >
            Booking, Cancellation &amp; Refund Policy
          </a>
        </p>
      </div>

    </section>
  );
}
