import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, CheckCircle2, ChevronDown } from 'lucide-react';
import { services } from '@/lib/data';

// Generate static params if desired, though not strictly required for dynamic dev
export function generateStaticParams() {
  return services.map((service) => ({
    slug: service.slug,
  }));
}

export default async function ServiceDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  const service = services.find((s) => s.slug === resolvedParams.slug);

  if (!service) {
    notFound();
  }

  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="bg-slate-900 text-white pt-32 pb-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="max-w-4xl mx-auto relative z-10">
          <Link href="/services" className="inline-flex items-center text-blue-400 hover:text-white mb-8 transition-colors font-medium">
            <ArrowLeft className="w-4 h-4 mr-2" /> Back to Services
          </Link>
          <h1 className="text-5xl lg:text-7xl font-playfair font-bold mb-6">{service.title}</h1>
          <p className="text-xl lg:text-2xl text-slate-300 leading-relaxed max-w-2xl">{service.description}</p>
        </div>
        {/* Abstract Background Element */}
        <div className="absolute right-0 top-0 w-1/2 h-full opacity-20 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-400 via-transparent to-transparent"></div>
      </section>

      {/* Content */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
          
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-16">
            
            {/* Overview */}
            <div>
              <h2 className="text-3xl font-playfair font-bold text-slate-900 mb-6">Overview</h2>
              <p className="text-lg text-slate-600 leading-relaxed">{service.overview}</p>
            </div>

            {/* Symptoms / When to consider */}
            <div className="bg-slate-50 rounded-3xl p-8 border border-slate-100">
              <h2 className="text-2xl font-playfair font-bold text-slate-900 mb-6">When to Consider {service.title}</h2>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {service.symptoms.map((symptom, i) => (
                  <li key={i} className="flex items-start">
                    <CheckCircle2 className="w-5 h-5 text-blue-600 shrink-0 mr-3 mt-0.5" />
                    <span className="text-slate-700">{symptom}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Process */}
            <div>
              <h2 className="text-3xl font-playfair font-bold text-slate-900 mb-8">The Treatment Process</h2>
              <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-blue-600 before:via-blue-200 before:to-transparent">
                {service.process.map((step, i) => (
                  <div key={i} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                    <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-white bg-blue-600 text-white font-bold shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow-md z-10">
                      {i + 1}
                    </div>
                    <div className="w-[calc(100%-4rem)] md:w-[calc(50%-3rem)] bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                      <h4 className="font-bold text-slate-900 text-lg">{step}</h4>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Recovery & Benefits */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-2xl font-playfair font-bold text-slate-900 mb-4">Benefits</h3>
                <ul className="space-y-3 text-slate-600">
                  {service.benefits.map((benefit, i) => (
                    <li key={i} className="flex items-start">
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-600 mr-3 mt-2 shrink-0"></span>
                      {benefit}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="text-2xl font-playfair font-bold text-slate-900 mb-4">Recovery</h3>
                <p className="text-slate-600 leading-relaxed bg-blue-50 p-6 rounded-2xl text-sm">
                  {service.recovery}
                </p>
              </div>
            </div>

            {/* FAQs Specific to Service */}
            <div>
              <h2 className="text-3xl font-playfair font-bold text-slate-900 mb-8">Frequently Asked Questions</h2>
              <div className="space-y-4">
                {service.faqs.map((faq, i) => (
                  <details key={i} className="group bg-white border border-slate-200 rounded-2xl p-6 [&_summary::-webkit-details-marker]:hidden">
                    <summary className="flex cursor-pointer items-center justify-between gap-1.5 font-semibold text-slate-900">
                      <h2 className="text-lg">{faq.question}</h2>
                      <span className="shrink-0 rounded-full bg-slate-50 p-2 text-slate-900 group-open:-rotate-180 transition-transform">
                        <ChevronDown className="w-5 h-5" />
                      </span>
                    </summary>
                    <p className="mt-4 leading-relaxed text-slate-600 border-t border-slate-100 pt-4">
                      {faq.answer}
                    </p>
                  </details>
                ))}
              </div>
            </div>
            
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-32 bg-slate-900 rounded-[2rem] p-8 text-white shadow-2xl">
              <h3 className="text-2xl font-playfair font-bold mb-4">Ready to start?</h3>
              <p className="text-slate-300 mb-8">Schedule a consultation for {service.title} and let our experts guide you.</p>
              
              <Link href="/book" className="block w-full bg-blue-600 hover:bg-blue-700 text-white text-center py-4 rounded-full font-bold transition-colors mb-4 shadow-lg">
                Book Consultation
              </Link>
              <a href="tel:+15550000000" className="block w-full bg-white/10 hover:bg-white/20 text-white text-center py-4 rounded-full font-semibold transition-colors border border-white/10">
                Call Us Now
              </a>
              
              <div className="mt-8 pt-8 border-t border-white/10">
                <p className="text-sm text-slate-400 text-center">Have a quick question?</p>
                <button className="mt-4 w-full text-center text-blue-400 font-medium hover:text-white transition-colors">
                  Open Chat Assistant
                </button>
              </div>
            </div>
          </div>
          
        </div>
      </section>
    </div>
  );
}
