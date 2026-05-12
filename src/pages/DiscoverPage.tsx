import { Compass } from 'lucide-react';

export default function DiscoverPage() {
  return (
    <div className="flex flex-col items-center justify-center h-full text-white px-8 text-center relative z-10">
       <div className="w-20 h-20 bg-white/5 rounded-3xl flex items-center justify-center border border-white/10 mb-8 backdrop-blur-md">
         <Compass className="w-10 h-10 text-[#FF4D00]" />
       </div>
       <h2 className="text-3xl font-black tracking-tighter mb-4">Discover New Stories</h2>
       <p className="text-xs text-white/50 max-w-[250px] font-medium leading-relaxed uppercase tracking-widest">
         AI recommendations are currently brewing your next binge obsession.
       </p>
    </div>
  );
}
