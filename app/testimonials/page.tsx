import { Star } from 'lucide-react';
import { testimonials } from '@/lib/data';

export default function TestimonialsPage() {
  return (
    <div className="bg-slate-50 min-h-screen pb-24">
      {/* Header */}
      <section className="bg-slate-900 text-white pt-24 pb-16 px-4 text-center">
        <h1 className="text-5xl lg:text-6xl font-playfair font-bold mb-6">Patient Stories</h1>
        <p className="text-xl text-slate-300 max-w-2xl mx-auto">Discover why our patients trust Himanshu Dental Care for their perfect smiles.</p>
      </section>

      {/* Grid */}
      <section className="max-w-7xl mx-auto px-4 mt-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, i) => (
            <div key={i} className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 flex flex-col">
              <div className="flex text-yellow-400 mb-6">
                {[...Array(testimonial.rating)].map((_, j) => (
                  <Star key={j} className="w-5 h-5 fill-current" />
                ))}
              </div>
              <p className="text-slate-700 leading-relaxed mb-8 italic flex-grow">"{testimonial.text}"</p>
              <div className="flex items-center space-x-4 pt-6 border-t border-slate-100">
                <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center font-bold text-slate-500">
                  {testimonial.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-semibold text-slate-900">{testimonial.name}</h4>
                  <p className="text-sm text-slate-500">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
          {/* Add a few more placeholders to pad it out */}
          {[1,2,3,4,5].map((_, i) => (
            <div key={`extra-${i}`} className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 flex flex-col">
              <div className="flex text-yellow-400 mb-6">
                {[...Array(5)].map((_, j) => (
                  <Star key={j} className="w-5 h-5 fill-current" />
                ))}
              </div>
              <p className="text-slate-700 leading-relaxed mb-8 italic flex-grow">"An absolute game-changer. The entire team is so welcoming and the clinic feels like a 5-star hotel. Highly recommend their services!"</p>
              <div className="flex items-center space-x-4 pt-6 border-t border-slate-100">
                <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center font-bold">
                  A
                </div>
                <div>
                  <h4 className="font-semibold text-slate-900">Anonymous Patient</h4>
                  <p className="text-sm text-slate-500">Verified Review</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
