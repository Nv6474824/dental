import { Loader2 } from 'lucide-react';

export default function Loading() {
  return (
    <div className="fixed inset-0 bg-white z-[200] flex flex-col items-center justify-center">
      <div className="relative">
        <div className="w-20 h-20 bg-slate-50 rounded-2xl flex items-center justify-center shadow-sm">
          <span className="text-slate-900 font-playfair font-bold text-4xl">L</span>
        </div>
        <div className="absolute -bottom-8 left-1/2 -translate-x-1/2">
           <Loader2 className="w-6 h-6 text-blue-600 animate-spin" />
        </div>
      </div>
    </div>
  );
}
