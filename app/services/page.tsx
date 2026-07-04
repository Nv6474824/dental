import { CheckCircle2, Star, Shield, Clock } from 'lucide-react';
import Link from 'next/link';

const services = [
  {
    title: 'Cosmetic Dentistry',
    description: 'Transform your smile with veneers, bonding, and professional whitening.',
    features: ['Porcelain Veneers', 'Teeth Whitening', 'Dental Bonding', 'Smile Makeovers']
  },
  {
    title: 'Dental Implants',
    description: 'Permanent, natural-looking replacements for missing teeth.',
    features: ['Single Implants', 'All-on-4', 'Bone Grafting', 'Implant Restorations']
  },
  {
    title: 'Periodontics',
    description: 'Expert care for your gums and supporting structures.',
    features: ['Gum Disease Treatment', 'Gum Grafting', 'Crown Lengthening', 'Deep Cleaning']
  },
  {
    title: 'General Dentistry',
    description: 'Comprehensive care to maintain your oral health.',
    features: ['Exams & Cleanings', 'Fillings', 'Root Canals', 'Extractions']
  }
];

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-slate-50 pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-16">
        <h1 className="text-4xl lg:text-5xl font-playfair font-bold text-slate-900 mb-6">Our Services</h1>
        <p className="text-lg text-slate-600 max-w-2xl mx-auto">
          Comprehensive, state-of-the-art dental care tailored to your unique needs.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service, idx) => (
            <div key={idx} className="bg-white rounded-[2rem] p-8 shadow-sm border border-slate-100 hover:shadow-xl transition-shadow">
              <h3 className="text-2xl font-playfair font-bold text-slate-900 mb-4">{service.title}</h3>
              <p className="text-slate-600 mb-8">{service.description}</p>
              <ul className="space-y-3">
                {service.features.map((feature, fIdx) => (
                  <li key={fIdx} className="flex items-center text-slate-700">
                    <CheckCircle2 className="w-5 h-5 text-blue-600 mr-3" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
