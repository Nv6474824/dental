import Image from 'next/image';
import { CheckCircle2, Award, GraduationCap, Clock } from 'lucide-react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      <section className="bg-slate-900 text-white pt-24 pb-32 px-4 sm:px-6 lg:px-8 text-center relative overflow-hidden">
        <div className="relative z-10 max-w-3xl mx-auto">
          <h1 className="text-5xl lg:text-6xl font-playfair font-bold mb-6">About Himanshu Dental Care</h1>
          <p className="text-xl text-slate-300 leading-relaxed">
            A sanctuary for premium dental care where artistry meets advanced medical science.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-20 relative z-20 pb-24">
        <div className="bg-white rounded-[3rem] p-8 lg:p-16 shadow-sm border border-slate-100 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="order-2 lg:order-1 space-y-6">
            <h2 className="text-sm font-bold text-blue-600 tracking-widest uppercase mb-3">Lead Specialist</h2>
            <h3 className="text-4xl font-playfair font-bold text-slate-900">Dr. Himanshu Verma</h3>
            <p className="text-xl text-slate-500 font-playfair italic">MDS (Periodontology & Implantology)</p>
            
            <div className="space-y-4 text-slate-600 leading-relaxed">
              <p>
                Specializing in Periodontology and Implantology, Dr. Himanshu Verma brings a level of precision and artistry that is unmatched in dental care.
              </p>
              <p>
                With a commitment to advanced medical protocols and a patient-first approach, Dr. Verma ensures that every treatment is tailored for optimal oral health and natural beauty.
              </p>
            </div>
            
            <ul className="space-y-3 pt-4">
              {[
                'Specialist in Periodontology & Implantology',
                'Advanced Dental Treatment Protocols',
                'Focus on Patient Comfort and Care',
                'Dedicated to Long-term Oral Health'
              ].map((item, i) => (
                <li key={i} className="flex items-start">
                  <CheckCircle2 className="w-5 h-5 text-blue-600 mr-3 shrink-0 mt-0.5" />
                  <span className="text-slate-700 font-medium">{item}</span>
                </li>
              ))}
            </ul>
          </div>
          
          <div className="order-1 lg:order-2 relative h-[500px] rounded-3xl overflow-hidden border-4 border-white shadow-xl bg-slate-100">
            <Image 
              src="/doctor.jpg"
              alt="Dr. Himanshu Verma"
              fill
              className="object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </section>

      <section className="py-24 bg-blue-600 text-white text-center px-4">
        <h2 className="text-4xl font-playfair font-bold mb-6">Experience Himanshu Dental Care</h2>
        <Link href="/book" className="inline-flex items-center bg-white text-blue-600 px-8 py-4 rounded-full text-lg font-bold hover:bg-slate-100 transition-colors shadow-xl">
          Schedule Consultation <ArrowRight className="ml-2 w-5 h-5" />
        </Link>
      </section>
    </div>
  );
}
