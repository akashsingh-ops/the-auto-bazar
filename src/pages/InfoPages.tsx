import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { DISPLAY_CITY, DISPLAY_EMAIL, DISPLAY_PHONE, WHATSAPP_NUMBER } from '../utils/format';

interface InfoPageProps {
  page: 'about' | 'contact' | 'returns' | 'privacy' | 'terms';
}

export function InfoPages({ page }: InfoPageProps) {
  if (page === 'contact') {
    return (
      <div className="max-w-4xl mx-auto px-4 md:px-6 pt-8 md:pt-12 pb-16 space-y-8">
        <div>
          <h1 className="text-[28px] md:text-[36px] font-bold text-navy-brand tracking-tight">
            Contact Us
          </h1>
          <p className="text-[15px] text-ink-muted mt-2 max-w-2xl">
            Reach our parts desk directly for fitment confirmation, side preference, or dispatch estimates across India.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white rounded-2xl shadow-[var(--shadow-card)] p-5 space-y-2">
            <Phone className="w-5 h-5 text-teal-brand" />
            <div className="text-sm font-bold text-navy-brand">Phone & WhatsApp</div>
            <div className="text-sm text-ink-muted tabular-nums">{DISPLAY_PHONE}</div>
          </div>
          <div className="bg-white rounded-2xl shadow-[var(--shadow-card)] p-5 space-y-2">
            <Mail className="w-5 h-5 text-teal-brand" />
            <div className="text-sm font-bold text-navy-brand">Email</div>
            <div className="text-sm text-ink-muted break-all">{DISPLAY_EMAIL}</div>
          </div>
          <div className="bg-white rounded-2xl shadow-[var(--shadow-card)] p-5 space-y-2">
            <MapPin className="w-5 h-5 text-teal-brand" />
            <div className="text-sm font-bold text-navy-brand">Counter</div>
            <div className="text-sm text-ink-muted">{DISPLAY_CITY}</div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-[var(--shadow-card)] p-6 md:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-bold text-navy-brand">Fastest reply is on WhatsApp</h2>
            <p className="text-sm text-ink-muted mt-1">
              Mon – Sat · 10:00 AM to 7:00 PM IST. Share your car model, year, and part photo.
            </p>
          </div>
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Hello The Auto Bazaar, I have a question about a car part.')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[48px] px-6 rounded-xl bg-red-brand hover:bg-red-hover text-white text-sm font-bold inline-flex items-center gap-2 whitespace-nowrap shrink-0"
          >
            <MessageCircle className="w-4 h-4" /> Message on WhatsApp
          </a>
        </div>
      </div>
    );
  }

  const copy: Record<
    Exclude<InfoPageProps['page'], 'contact'>,
    { title: string; lead: string; sections: { heading: string; body: string }[] }
  > = {
    about: {
      title: 'About The Auto Bazaar',
      lead: 'Sasta Genuine Car Parts, Seedha Ghar Tak! We supply genuine car lights, trims, and body parts to car owners, mechanics, and workshops across India.',
      sections: [
        {
          heading: 'Enquiry-first buying',
          body: 'Auto parts vary by year, trim, and side. Instead of collecting online payments upfront, we let you shortlist parts with transparent pricing and send the list directly to our team on WhatsApp.',
        },
        {
          heading: 'Clear condition & fitment notes',
          body: 'Every listing shows which car models and years a part fits, along with the part condition, MRP reference, and stock status so you know what to expect before our team packs it.',
        },
        {
          heading: 'Built for speed on mobile',
          body: 'Whether you are a car owner or a workshop technician standing next to a vehicle, you can find a part, add quantities, and send an enquiry in under a minute.',
        },
      ],
    },
    returns: {
      title: 'Returns & Fitment Check',
      lead: 'Every part dispatched by The Auto Bazaar includes a 7-day fitment check period from delivery.',
      sections: [
        {
          heading: 'Reporting an issue',
          body: 'Record a short unboxing video when the parcel arrives. If the part is damaged in transit or does not match the agreed model/side, share the video on WhatsApp within 48 hours.',
        },
        {
          heading: 'Exchange eligibility',
          body: 'Parts must be returned in the same condition with original brackets, dust caps, and labels intact. Items altered, painted, or damaged during installation are not eligible for return.',
        },
        {
          heading: 'Dispatch coordination',
          body: 'Our team arranges pickup or return shipping instructions directly over WhatsApp along with your enquiry number.',
        },
      ],
    },
    privacy: {
      title: 'Privacy Policy',
      lead: 'We collect only the details needed to respond to your parts enquiry and show your past enquiries.',
      sections: [
        {
          heading: 'Information you share',
          body: 'When you sign in or submit an enquiry, we store your name, email address, phone number, car model details, and the list of requested parts.',
        },
        {
          heading: 'How we use it',
          body: 'Your contact details are used solely to confirm stock availability, share live part photos if requested, and coordinate delivery via WhatsApp or phone.',
        },
        {
          heading: 'No payment data stored',
          body: 'The Auto Bazaar website does not process online card or UPI payments, so no financial account details are stored here.',
        },
      ],
    },
    terms: {
      title: 'Terms of Use',
      lead: 'By browsing the catalogue or submitting an enquiry on The Auto Bazaar, you agree to the terms below.',
      sections: [
        {
          heading: 'Reference pricing',
          body: 'Listed prices and MRPs are shown for transparency. Because inventory includes genuine OEM surplus and tested used units, final availability and courier charges are confirmed by our team before dispatch.',
        },
        {
          heading: 'Fitment responsibility',
          body: 'Please confirm your vehicle model, year, trim, and side (LH/RH) on WhatsApp before approving dispatch.',
        },
        {
          heading: 'Enquiry numbers',
          body: 'Submitting an enquiry creates a reference number for WhatsApp communication. It is not an online purchase contract or payment receipt.',
        },
      ],
    },
  };

  const doc = copy[page];

  return (
    <div className="max-w-3xl mx-auto px-4 md:px-6 pt-8 md:pt-12 pb-16">
      <h1 className="text-[28px] md:text-[36px] font-bold text-navy-brand tracking-tight">
        {doc.title}
      </h1>
      <p className="text-[16px] text-ink-muted mt-3 leading-relaxed">{doc.lead}</p>

      <div className="mt-8 bg-white rounded-2xl shadow-[var(--shadow-card)] divide-y divide-line">
        {doc.sections.map((section) => (
          <section key={section.heading} className="p-6 md:p-7 space-y-2">
            <h2 className="text-lg font-bold text-navy-brand">{section.heading}</h2>
            <p className="text-[15px] leading-relaxed text-ink-muted">{section.body}</p>
          </section>
        ))}
      </div>
    </div>
  );
}
