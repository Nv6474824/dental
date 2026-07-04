"use client";
import { useState } from 'react';
import { Calendar, CheckCircle2 } from 'lucide-react';

export default function BookPage() {
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSuccess(true);
  };

  return (
    <div className="min-h-screen bg-slate-50 pt-24 pb-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-[3rem] p-8 md:p-16 shadow-xl border border-slate-100 relative overflow-hidden">
          {isSuccess ? (
            <div className="text-center py-16">
              <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle2 className="w-10 h-10 text-green-600" />
              </div>
              <h3 className="text-3xl font-playfair font-bold text-slate-900 mb-4">Request Sent!</h3>
              <p className="text-slate-600 mb-8">Thank you for choosing Himanshu Dental Care. Our team will contact you shortly.</p>
              <button onClick={() => setIsSuccess(false)} className="bg-blue-600 text-white rounded-xl py-4 px-8 font-semibold hover:bg-blue-700 transition-colors">
                Book Another Appointment
              </button>
            </div>
          ) : (
            <div>
              <div className="text-center mb-12">
                <h1 className="text-4xl font-playfair font-bold text-slate-900 mb-4">Request an Appointment</h1>
                <p className="text-slate-600">Fill out the form below and we will contact you to confirm.</p>
              </div>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">First Name</label>
                    <input required type="text" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-600" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Last Name</label>
                    <input required type="text" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-600" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Phone Number</label>
                  <input required type="tel" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-600" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Preferred Date (Optional)</label>
                  <input type="date" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-600" />
                </div>
                <button type="submit" className="w-full bg-blue-600 text-white rounded-xl py-4 font-semibold hover:bg-blue-700 transition-colors flex items-center justify-center">
                  <Calendar className="w-5 h-5 mr-2" /> Request Appointment
                </button>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
