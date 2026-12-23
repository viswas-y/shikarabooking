import React from 'react';
import { ArrowLeft, MapPin, Phone, Mail, ShieldCheck, ArrowRight } from 'lucide-react';
import { shikaraConfig } from '../config/shikaraConfig';
import SectionHeader from '../components/SectionHeader';

export default function AboutPage({ onNavigate }) {
  return (
    <div className="pt-28 sm:pt-36 pb-20 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto text-slate-900">
      <button
        type="button"
        onClick={() => onNavigate('/')}
        className="inline-flex items-center gap-2 text-xs font-bold text-[#163b2f] hover:text-emerald-700 mb-6 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Main Page</span>
      </button>

      <SectionHeader
        align="left"
        as="h1"
        eyebrow="ABOUT ALLEPPEY SHIKARA"
        title={
          <>
            About <span className="italic font-normal text-[#16A34A]">Alleppey Shikara</span>
          </>
        }
        subtitle={shikaraConfig.businessDescription}
        headingClassName="text-3xl sm:text-5xl lg:text-5xl"
        className="mb-10"
      />

      <div className="bg-white rounded-3xl p-6 sm:p-9 shadow-card border border-slate-200/90 space-y-6 text-xs sm:text-sm text-slate-700 leading-relaxed mb-8">
        <div>
          <h2 className="text-xl font-bold font-serif text-[#004730] mb-2">
            Who We Are &amp; How Rides Are Operated
          </h2>
          <p>
            <strong>Alleppey Shikara is a local booking service. We arrange private Shikara rides operated by local boat owners in Alleppey.</strong>
          </p>
          <p className="mt-2.5 text-slate-600">
            We coordinate bookings directly with independent local Shikara boat owners and captains operating from {shikaraConfig.jettyAddress}, so guests can reserve a private boat for their group with clear per-boat rates before arriving.
          </p>
        </div>

        <div className="pt-5 border-t border-slate-100">
          <h2 className="text-xl font-bold font-serif text-[#004730] mb-3">
            Transparent Boat Pricing
          </h2>
          <ul className="space-y-1.5 text-slate-700">
            <li>• <strong>2 Hours:</strong> ₹2,000 per boat (up to 6 guests)</li>
            <li>• <strong>3 Hours:</strong> ₹3,000 per boat (up to 6 guests)</li>
            <li>• <strong>4 Hours:</strong> ₹4,000 per boat (up to 6 guests)</li>
          </ul>
          <p className="mt-3 text-xs text-slate-500">
            Note on per-person splits: {shikaraConfig.pricing.perPersonClarification}
          </p>
        </div>

        <div className="pt-5 border-t border-slate-100">
          <h2 className="text-xl font-bold font-serif text-[#004730] mb-2">
            Advance Payment &amp; Policy
          </h2>
          <p>
            A ₹1,000 advance confirms the booking. The balance is paid {shikaraConfig.pricing.balancePaymentText}.
          </p>
          <p className="mt-2 font-medium text-slate-900">
            {shikaraConfig.upi.paymentText}
          </p>
          <div className="mt-4 flex flex-wrap gap-4 text-xs font-bold text-[#163b2f]">
            <a
              href="/booking-policy"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/booking-policy');
              }}
              className="inline-flex items-center gap-1 underline hover:text-emerald-700"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>Booking, Cancellation &amp; Refund Policy</span>
            </a>
            <a
              href="/contact"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/contact');
              }}
              className="inline-flex items-center gap-1 underline hover:text-emerald-700"
            >
              <span>Contact Details</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>

      <div className="bg-slate-50 border border-slate-200 rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs sm:text-sm text-slate-700">
        <div className="space-y-1">
          <div className="font-bold text-slate-900">{shikaraConfig.brandName}</div>
          <div className="flex items-center gap-1.5">
            <MapPin className="w-4 h-4 text-[#163b2f] shrink-0" />
            <span>{shikaraConfig.jettyAddress}</span>
          </div>
          <div className="flex flex-wrap items-center gap-4 pt-1">
            <a href={`tel:${shikaraConfig.phoneNumberClean}`} className="inline-flex items-center gap-1 font-semibold text-[#163b2f] hover:underline">
              <Phone className="w-3.5 h-3.5" />
              <span>Phone: {shikaraConfig.phoneFormatted}</span>
            </a>
            <a href={`mailto:${shikaraConfig.email}`} className="inline-flex items-center gap-1 font-semibold text-[#163b2f] hover:underline">
              <Mail className="w-3.5 h-3.5" />
              <span>Email: {shikaraConfig.email}</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
