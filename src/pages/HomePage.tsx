import { Search, Bell, Crown, Play } from 'lucide-react';
import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { mockDramas } from '../data/mock';

export default function HomePage() {
  const navigate = useNavigate();
  const heroDrama = mockDramas[0];

  return (
    <div className="w-full min-h-screen bg-transparent text-white pb-20 relative z-10">
      {/* Top Bar */}
      <header className="absolute top-0 w-full z-50 px-6 pt-safe flex items-center justify-between mt-4">
        <h1 className="text-2xl font-bold tracking-tighter italic drop-shadow-md">ZUZU <span className="text-[#FF4D00]">TV</span></h1>
        <div className="flex items-center gap-4">
          <button className="p-2.5 bg-white/5 border border-white/10 backdrop-blur-md rounded-full text-white/80 hover:text-white hover:bg-white/10 transition-colors">
            <Search className="w-5 h-5" />
          </button>
          <button className="p-2.5 bg-white/5 border border-white/10 backdrop-blur-md rounded-full text-white/80 hover:text-white hover:bg-white/10 transition-colors relative">
            <Bell className="w-5 h-5" />
            <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-[#FF4D00] rounded-full shadow-[0_0_8px_rgba(255,77,0,0.8)]" />
          </button>
        </div>
      </header>

      {/* Hero Carousel */}
      <section className="relative w-full aspect-[4/5] overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#05070A] z-10" />
        <img
          src={heroDrama.posterUrl}
          alt={heroDrama.title}
          className="object-cover w-full h-full"
        />
        
        <div className="absolute bottom-10 left-0 w-full px-8 z-20 flex flex-col items-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-3 mb-4"
          >
            {heroDrama.genres.map((genre, i) => (
              <span key={genre} className="text-[10px] font-bold uppercase tracking-widest px-3 py-1 bg-white/5 border border-white/20 backdrop-blur-md rounded text-white shadow-lg">
                {genre}
              </span>
            ))}
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl font-black text-center mb-8 drop-shadow-2xl tracking-tighter leading-tight"
          >
            {heroDrama.title.split(' ').slice(0, -1).join(' ')} <br/><span className="text-[#FF4D00]">{heroDrama.title.split(' ').slice(-1)}</span>
          </motion.h2>
          
          <motion.button
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            onClick={() => navigate('/play')}
            className="flex items-center justify-center gap-2 w-full max-w-[220px] h-12 bg-white text-black hover:bg-[#FF4D00] hover:text-white rounded-full font-bold shadow-[0_0_20px_rgba(255,255,255,0.2)] hover:shadow-[0_0_20px_rgba(255,77,0,0.4)] transition-all active:scale-95 text-sm"
          >
            PLAY NOW
          </motion.button>
        </div>
      </section>

      {/* Shelves */}
      <section className="px-6 mt-8">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-base font-bold uppercase tracking-wider">Trending Now</h3>
          <button className="text-[10px] text-[#FF4D00] font-bold uppercase tracking-widest">See All</button>
        </div>
        <div className="flex gap-4 overflow-x-auto no-scrollbar pb-4 pr-6 -mx-6 px-6">
          {mockDramas.slice(1).map((drama) => (
            <div 
              key={drama.id} 
              onClick={() => navigate('/play')}
              className="relative shrink-0 w-32 aspect-[2/3] rounded-[20px] overflow-hidden cursor-pointer group border border-white/10"
            >
              <img 
                src={drama.posterUrl} 
                alt={drama.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-100" />
              {drama.isVip && (
                <div className="absolute top-2 left-2 bg-[#FFD700] text-black text-[10px] font-black px-2 py-0.5 rounded shadow-lg">
                  VIP
                </div>
              )}
              <div className="absolute bottom-4 left-3 right-3">
                <p className="text-xs font-bold text-white line-clamp-2 leading-tight drop-shadow-md">{drama.title}</p>
                <p className="text-[10px] text-white/50 mt-1.5 font-medium">{drama.views} plays</p>
              </div>
            </div>
          ))}
        </div>
      </section>
      
      <section className="px-6 mt-4">
        <h3 className="text-base font-bold uppercase tracking-wider mb-4">Continue Watching</h3>
        <div className="flex gap-4 overflow-x-auto no-scrollbar pb-4 pr-6 -mx-6 px-6">
          {mockDramas.map((drama) => (
            <div 
              key={`continue-${drama.id}`} 
              onClick={() => navigate('/play')}
              className="relative shrink-0 w-[240px] h-[140px] rounded-[24px] overflow-hidden cursor-pointer group border border-white/10"
            >
              <img 
                src={drama.posterUrl} 
                alt={drama.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/50 group-hover:bg-black/30 transition-colors" />
              <div className="absolute inset-0 flex items-center justify-center opacity-80 group-hover:opacity-100 transition-opacity">
                 <div className="w-12 h-12 rounded-full border border-white/20 bg-white/10 backdrop-blur-md flex items-center justify-center">
                    <Play className="w-5 h-5 fill-white text-white ml-1" />
                 </div>
              </div>
              <div className="absolute bottom-0 left-0 w-full h-1.5 bg-[#111]">
                <div className="h-full bg-[#FF4D00]" style={{ width: `${Math.random() * 60 + 20}%` }} />
              </div>
              <div className="absolute bottom-4 left-4 right-4">
                <p className="text-sm font-bold text-white line-clamp-1 drop-shadow-md tracking-tight">{drama.title}</p>
                <p className="text-[10px] font-bold tracking-wider text-white/60 mt-1 uppercase">Episode {Math.floor(Math.random() * 10 + 1)}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
