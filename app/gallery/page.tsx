import Image from 'next/image';

const images = [
  { src: 'https://picsum.photos/seed/dental-clinic-1/800/600', category: 'Clinic Interior', alt: 'Reception Area' },
  { src: 'https://picsum.photos/seed/dental-clinic-2/800/600', category: 'Clinic Interior', alt: 'Treatment Room' },
  { src: 'https://picsum.photos/seed/dental-smile-1/800/600', category: 'Smile Makeovers', alt: 'Before & After' },
  { src: 'https://picsum.photos/seed/dental-tech-1/800/600', category: 'Technology', alt: 'CBCT Scanner' },
  { src: 'https://picsum.photos/seed/dental-clinic-3/800/600', category: 'Clinic Interior', alt: 'Waiting Lounge' },
  { src: 'https://picsum.photos/seed/dental-smile-2/800/600', category: 'Smile Makeovers', alt: 'Veneers Result' },
];

export default function GalleryPage() {
  return (
    <div className="min-h-screen bg-slate-50 pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-12">
        <h1 className="text-4xl font-playfair font-bold text-slate-900 mb-4">Our Clinic Gallery</h1>
        <p className="text-lg text-slate-600 max-w-2xl mx-auto">Take a tour of Himanshu Dental Care. We have designed our clinic to provide a comfortable and welcoming environment for all our patients.</p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {images.map((image, i) => (
            <div key={i} className="group relative h-[300px] rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow cursor-pointer">
              <Image 
                src={image.src}
                alt={image.alt}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <p className="text-blue-400 text-sm font-semibold tracking-wider uppercase mb-1">{image.category}</p>
                  <p className="text-white text-lg font-medium">{image.alt}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
