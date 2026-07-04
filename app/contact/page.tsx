import { MapPin, Phone, Mail, Clock } from 'lucide-react';

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-slate-50 pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-12">
        <h1 className="text-4xl font-playfair font-bold text-slate-900 mb-4">Contact Us</h1>
        <p className="text-lg text-slate-600 max-w-2xl mx-auto">Get in touch with Himanshu Dental Care.</p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100 flex flex-col items-center text-center hover:shadow-xl transition-shadow">
            <div className="bg-blue-50 p-4 rounded-2xl text-blue-600 mb-6">
              <MapPin className="w-7 h-7" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">Location</h3>
            <p className="text-slate-600">SBI Street, Station Road, Near Garg Nursing Home, Sikar, Rajasthan 332001</p>
          </div>
          
          <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100 flex flex-col items-center text-center hover:shadow-xl transition-shadow">
            <div className="bg-blue-50 p-4 rounded-2xl text-blue-600 mb-6">
              <Phone className="w-7 h-7" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">Call Us</h3>
            <a href="tel:+919887424895" className="text-blue-600 font-semibold hover:underline text-lg">09887424895</a>
          </div>
          
          <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100 flex flex-col items-center text-center hover:shadow-xl transition-shadow">
            <div className="bg-blue-50 p-4 rounded-2xl text-blue-600 mb-6">
              <Mail className="w-7 h-7" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">Email Us</h3>
            <a href="mailto:info@himanshudentalcare.com" className="text-blue-600 font-semibold hover:underline text-lg">info@himanshudentalcare.com</a>
          </div>

          <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100 flex flex-col items-center text-center hover:shadow-xl transition-shadow">
            <div className="bg-blue-50 p-4 rounded-2xl text-blue-600 mb-6">
              <Clock className="w-7 h-7" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">Hours</h3>
            <p className="text-slate-600 mb-1 text-sm">Mon-Thu: 9:30 AM–7:30 PM</p>
            <p className="text-slate-600 mb-1 text-sm">Fri: 9:30 AM–7:00 PM</p>
            <p className="text-slate-600 mb-1 text-sm">Sat: 10:00 AM–7:30 PM</p>
            <p className="text-slate-600 text-sm">Sun: 10:00 AM–3:00 PM</p>
          </div>
        </div>
      </div>
    </div>
  );
}
