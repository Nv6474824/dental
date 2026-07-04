import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Star, Shield, Clock, MapPin, CheckCircle2, Phone } from 'lucide-react';

export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-slate-900 pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <Image 
            src="https://picsum.photos/seed/dental-hero/1920/1080"
            alt="Dental Clinic"
            fill
            className="object-cover"
            priority
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="lg:w-2/3">
            <h1 className="text-5xl lg:text-7xl font-playfair font-bold text-white mb-6 leading-tight">
              Premium Dental Care for Your Perfect Smile
            </h1>
            <p className="text-xl text-slate-300 mb-10 max-w-2xl leading-relaxed">
              Experience world-class dental treatments with Dr. Himanshu Verma. We combine advanced technology with exceptional care to bring you the best in dentistry.
            </p>
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-6">
              <Link href="/book" className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-full text-lg font-medium transition-all shadow-[0_0_20px_rgba(37,99,235,0.4)] flex items-center justify-center">
                Book Appointment <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
              <a href="tel:+919887424895" className="bg-white/10 hover:bg-white/20 text-white backdrop-blur-sm border border-white/20 px-8 py-4 rounded-full text-lg font-medium transition-all flex items-center justify-center">
                <Phone className="mr-2 w-5 h-5" /> Call Now
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Intro Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-sm font-bold text-blue-600 tracking-widest uppercase mb-3">Welcome to Himanshu Dental Care</h2>
              <h3 className="text-4xl lg:text-5xl font-playfair font-bold mb-8">Redefining the Dental Experience</h3>
              <p className="text-lg text-slate-600 leading-relaxed mb-6">
                Led by Dr. Himanshu Verma (MDS Periodontology & Implantology), our clinic provides a comprehensive range of dental services tailored to your unique needs. We focus on delivering painless, high-quality, and aesthetic results.
              </p>
              <ul className="space-y-4 mt-8">
                {['Advanced Dental Technology', 'Specialist Care & Expertise', 'Painless Treatments', 'Comprehensive Smile Makeovers'].map((item, i) => (
                  <li key={i} className="flex items-center text-slate-700 font-medium">
                    <CheckCircle2 className="w-5 h-5 text-blue-600 mr-3" /> {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative h-[600px] rounded-3xl overflow-hidden shadow-2xl">
              <Image 
                src="https://picsum.photos/seed/clinic-reception/800/1000"
                alt="Clinic Reception"
                fill
                className="object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Contact Info Banner */}
      <section className="py-16 bg-slate-50 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex items-center space-x-4 p-6 bg-white rounded-2xl shadow-sm border border-slate-100">
              <div className="bg-blue-50 p-4 rounded-xl text-blue-600">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <p className="font-bold text-slate-900">Visit Us</p>
                <p className="text-slate-600 text-sm">SBI Street, Station Road, Sikar, Rajasthan 332001</p>
              </div>
            </div>
            <div className="flex items-center space-x-4 p-6 bg-white rounded-2xl shadow-sm border border-slate-100">
              <div className="bg-blue-50 p-4 rounded-xl text-blue-600">
                <Clock className="w-6 h-6" />
              </div>
              <div>
                <p className="font-bold text-slate-900">Working Hours</p>
                <p className="text-slate-600 text-sm">Mon-Sat: 9:30 AM - 7:30 PM</p>
              </div>
            </div>
            <div className="flex items-center space-x-4 p-6 bg-white rounded-2xl shadow-sm border border-slate-100">
              <div className="bg-blue-50 p-4 rounded-xl text-blue-600">
                <Phone className="w-6 h-6" />
              </div>
              <div>
                <p className="font-bold text-slate-900">Contact Us</p>
                <p className="text-slate-600 text-sm">09887424895</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
