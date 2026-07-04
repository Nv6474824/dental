import { ChevronDown, MessageSquare } from 'lucide-react';
import { faqs } from '@/lib/data';
import Link from 'next/link';

export default function FAQPage() {
  return (
    <div className="bg-white min-h-screen pb-24">
      {/* Header */}
      <section className="bg-slate-900 text-white pt-24 pb-16 px-4 text-center">
        <h1 className="text-5xl lg:text-6xl font-playfair font-bold mb-6">Frequently Asked Questions</h1>
        <p className="text-xl text-slate-300 max-w-2xl mx-auto">Everything you need to know about your visit and treatments at Himanshu Dental Care.</p>
      </section>

      <section className="max-w-4xl mx-auto px-4 mt-16">
        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <details key={i} className="group bg-slate-50 border border-slate-100 rounded-2xl p-6 [&_summary::-webkit-details-marker]:hidden">
              <summary className="flex cursor-pointer items-center justify-between gap-1.5 font-semibold text-slate-900">
                <h2 className="text-lg">{faq.question}</h2>
                <span className="shrink-0 rounded-full bg-white shadow-sm p-2 text-slate-900 group-open:-rotate-180 transition-transform">
                  <ChevronDown className="w-5 h-5" />
                </span>
              </summary>
              <p className="mt-4 leading-relaxed text-slate-600 border-t border-slate-200 pt-4">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>

        <div className="mt-16 bg-blue-50 rounded-[2rem] p-8 lg:p-12 text-center">
          <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm text-blue-600">
            <MessageSquare className="w-8 h-8" />
          </div>
          <h3 className="text-2xl font-playfair font-bold text-slate-900 mb-4">Still have questions?</h3>
          <p className="text-slate-600 mb-8 max-w-md mx-auto">Can't find the answer you're looking for? Please chat to our friendly team.</p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link href="/contact" className="bg-slate-900 text-white px-8 py-3 rounded-full font-medium hover:bg-slate-800 transition-colors">
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
