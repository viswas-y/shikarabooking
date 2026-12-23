import React from 'react';
import { ArrowLeft, ShieldCheck, Phone, Mail, MapPin, CreditCard } from 'lucide-react';
import { shikaraConfig } from '../config/shikaraConfig';

export default function PolicyPages({ type, onNavigate }) {
  const combinedPolicy = {
    title: 'Booking, Cancellation & Refund Policy',
    subtitle: 'Clear advance payment, balance check-in, and cancellation refund rules',
    body: (
      <div className="space-y-7 text-xs sm:text-sm text-slate-700 leading-relaxed">
        <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-slate-700">
          <strong>{shikaraConfig.businessDescription}</strong> {shikaraConfig.operatorDisclosure}
        </div>

        {/* Section 1: Advance & Balance Payment */}
        <div className="space-y-2.5">
          <h2 className="font-bold text-base sm:text-lg text-slate-900">
            1. Advance Booking &amp; Balance Payment
          </h2>
          <ul className="space-y-2 pl-1">
            <li>• <strong>A ₹1,000 advance confirms the booking.</strong> The balance is paid {shikaraConfig.pricing.balancePaymentText}.</li>
            <li>• Standard boat rates (up to 6 guests): <strong>2 hours ₹2,000</strong>, <strong>3 hours ₹3,000</strong>, <strong>4 hours ₹4,000</strong> per boat.</li>
          </ul>
          <div className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200 mt-3 flex items-start gap-2.5">
            <CreditCard className="w-4 h-4 text-[#163b2f] shrink-0 mt-0.5" />
            <p className="font-semibold text-slate-900">
              {shikaraConfig.upi.paymentText}
            </p>
          </div>
        </div>

        {/* Section 2: Guest Cancellations */}
        <div className="space-y-2.5 pt-4 border-t border-slate-100">
          <h2 className="font-bold text-base sm:text-lg text-slate-900">
            2. Cancellation &amp; Refund Rules
          </h2>
          <ul className="space-y-2.5 pl-1">
            <li>• <strong>Cancellation more than 24 hours before the ride:</strong> full refund of the advance.</li>
            <li>• <strong>Cancellation within 24 hours, or no-show:</strong> no refund.</li>
            <li>• <strong>If rain or weather makes the ride impossible:</strong> full refund.</li>
            <li>• <strong>If we or the boat operator cancel, or no boat is available:</strong> full refund.</li>
            <li>• <strong>Refund method &amp; timeline:</strong> Refunds are sent by UPI {shikaraConfig.pricing.refundTimelineText}.</li>
          </ul>
        </div>

        {/* Section 3: How to Request */}
        <div className="space-y-3 pt-4 border-t border-slate-100">
          <h2 className="font-bold text-base sm:text-lg text-slate-900">
            3. How to Contact for Changes or Refunds
          </h2>
          <p>
            Share your name, phone number, and ride date by phone, WhatsApp, or email:
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href={`tel:${shikaraConfig.phoneNumberClean}`}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-900 text-xs font-bold border border-slate-200"
            >
              <Phone className="w-3.5 h-3.5 text-[#163b2f]" />
              <span>Phone: {shikaraConfig.phoneFormatted}</span>
            </a>
            <a
              href={`https://wa.me/${shikaraConfig.whatsappNumber}?text=${encodeURIComponent(
                'Hello Alleppey Shikara! I would like to ask about a booking cancellation or refund.'
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#25D366] hover:bg-[#20ba5a] text-white text-xs font-bold shadow-sm transition-all"
            >
              <span>WhatsApp Support</span>
            </a>
            <a
              href={`mailto:${shikaraConfig.email}?subject=Booking%20%2F%20Refund%20Enquiry`}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold transition-all border border-slate-200"
            >
              <Mail className="w-3.5 h-3.5 text-[#163b2f]" />
              <span>{shikaraConfig.email}</span>
            </a>
          </div>
          <p className="text-[11px] text-slate-500 pt-1">
            {shikaraConfig.operatorDisclosure}
          </p>
        </div>
      </div>
    ),
  };

  const contentMap = {
    'booking-policy': combinedPolicy,
    'refund-policy': combinedPolicy,
    'privacy-policy': {
      title: 'Privacy Policy',
      subtitle: 'Information handled when you visit or send a booking enquiry',
      body: (
        <div className="space-y-4 text-xs sm:text-sm text-slate-600 leading-relaxed">
          <p>
            <strong>Alleppey Shikara</strong> does not require user accounts, does not collect online card payments on this website, and does not submit hidden forms from the booking calculator.
          </p>
          <h2 className="font-bold text-base text-slate-900 pt-2">1. Information You Choose to Send</h2>
          <p>
            When you tap a booking button to message on WhatsApp, place a phone call, or send an email, we only receive the information you choose to send:
          </p>
          <ul className="list-disc pl-5 space-y-1">
            <li>Your phone number / WhatsApp number (or email address if you email us)</li>
            <li>Preferred ride duration (2, 3, or 4 hours), cruise date, time slot, and guest count</li>
            <li>Any optional note you type and UPI transaction details when you pay the ₹1,000 advance or receive a refund</li>
          </ul>
          <h2 className="font-bold text-base text-slate-900 pt-2">2. How That Information Is Used</h2>
          <p>
            Your booking inquiry details are used only to check slot availability, coordinate your private Shikara ride with the local boat owner/operator at {shikaraConfig.jettyAddress}, and process advance confirmations or UPI refunds. We do not sell your contact details.
          </p>
          <h2 className="font-bold text-base text-slate-900 pt-2">3. Website Analytics Tag</h2>
          <p>
            This website includes Google Tag Manager (<code>GTM-PKVL3B8G</code>), which may collect basic browser and page-view analytics when you visit the site.
          </p>
          <p className="pt-2 text-xs text-slate-500">
            For any privacy question, contact {shikaraConfig.phoneFormatted} or email {shikaraConfig.email}.
          </p>
        </div>
      ),
    },
    'terms': {
      title: 'Terms of Service',
      subtitle: 'Booking service terms, safety guidelines, and ride conditions',
      body: (
        <div className="space-y-4 text-xs sm:text-sm text-slate-600 leading-relaxed">
          <p>
            {shikaraConfig.businessDescription} {shikaraConfig.operatorDisclosure}
          </p>

          <h2 className="font-bold text-base text-slate-900 pt-2">1. Boat Rates &amp; Capacity</h2>
          <p>
            Private Shikara rates are 2 hours ₹2,000, 3 hours ₹3,000, and 4 hours ₹4,000 per boat for up to 6 guests. Extra guests beyond 6 (up to 10 maximum) are charged ₹100 per person per hour.
          </p>

          <h2 className="font-bold text-base text-slate-900 pt-2">2. Safety &amp; Boarding</h2>
          <p>
            Guests are requested to follow the boat captain&apos;s safety instructions while onboard and wear the provided life jackets as advised. Please arrive at {shikaraConfig.jettyAddress} before departure time.
          </p>

          <h2 className="font-bold text-base text-slate-900 pt-2">3. Advance, Balance &amp; Cancellations</h2>
          <p>
            A ₹1,000 advance confirms the booking, with the balance paid {shikaraConfig.pricing.balancePaymentText}. See our full{' '}
            <a
              href="/booking-policy"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/booking-policy');
              }}
              className="font-bold text-[#163b2f] underline hover:text-emerald-700"
            >
              Booking, Cancellation &amp; Refund Policy
            </a>{' '}
            for refund rules.
          </p>
        </div>
      ),
    },
    'contact': {
      title: 'Contact Us',
      subtitle: 'Reach Alleppey Shikara for ride bookings, directions, or refund support',
      body: (
        <div className="space-y-6 text-xs sm:text-sm text-slate-600 leading-relaxed">
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-slate-700">
            <strong>{shikaraConfig.businessDescription}</strong> {shikaraConfig.operatorDisclosure}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
              <Phone className="w-5 h-5 text-[#163b2f]" />
              <div className="font-bold text-slate-900">{shikaraConfig.brandName}</div>
              <div className="text-xs text-slate-700">
                <strong>Contact:</strong> {shikaraConfig.contactLabel}
              </div>
              <a href={`tel:${shikaraConfig.phoneNumberClean}`} className="text-emerald-800 font-bold block hover:underline">
                Phone: {shikaraConfig.phoneFormatted}
              </a>
              <a
                href={`mailto:${shikaraConfig.email}`}
                className="text-[#163b2f] font-semibold block hover:underline"
              >
                Email: {shikaraConfig.email}
              </a>
            </div>

            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
              <MapPin className="w-5 h-5 text-emerald-700" />
              <strong className="block text-slate-900 font-bold">Boarding Address</strong>
              <p className="text-slate-700">{shikaraConfig.jettyAddress}</p>
              <a
                href={shikaraConfig.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block pt-1 text-xs font-bold text-[#163b2f] hover:underline"
              >
                Open in Google Maps ↗
              </a>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200 text-xs sm:text-sm text-slate-800">
            <strong>Advance Payment:</strong> {shikaraConfig.upi.paymentText}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={`https://wa.me/${shikaraConfig.whatsappNumber}?text=${encodeURIComponent(
                'Hello Alleppey Shikara! I would like to enquire about a private Shikara ride.'
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#25D366] hover:bg-[#20ba5a] text-white font-bold text-xs sm:text-sm shadow-sm transition-all"
            >
              <span>Message on WhatsApp</span>
            </a>
            <a
              href="/booking-policy"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/booking-policy');
              }}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#163b2f] underline hover:text-emerald-700"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>Booking, Cancellation &amp; Refund Policy</span>
            </a>
          </div>
          <p className="text-[11px] text-slate-500">
            {shikaraConfig.operatorDisclosure}
          </p>
        </div>
      ),
    },
  };

  const page = contentMap[type] || combinedPolicy;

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

      <div className="mb-10">
        <div className="flex items-center gap-3 mb-3">
          <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#004730] font-sans">
            ALLEPPEY SHIKARA INFORMATION
          </span>
          <span className="h-px w-10 bg-[#004730]/30" aria-hidden="true" />
        </div>
        <h1 className="text-3xl sm:text-5xl font-bold font-serif text-[#004730] tracking-tight leading-[1.12]">
          {page.title}
        </h1>
        <p className="text-sm sm:text-base text-slate-600 mt-3">
          {page.subtitle}
        </p>
      </div>

      <div className="bg-white rounded-3xl p-6 sm:p-9 shadow-card border border-slate-200/90 mb-10">
        {page.body}
      </div>
    </div>
  );
}
