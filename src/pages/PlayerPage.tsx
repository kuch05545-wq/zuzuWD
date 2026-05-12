import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence, useAnimation } from 'motion/react';
import { ChevronLeft, MoreHorizontal, Heart, MessageCircle, Share2, Plus, Play } from 'lucide-react';
import { mockEpisodes, mockDramas } from '../data/mock';

export default function PlayerPage() {
  const navigate = useNavigate();
  const [currentIdx, setCurrentIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);
  const controls = useAnimation();
  
  const currentEp = mockEpisodes[currentIdx];
  const drama = mockDramas.find(d => d.id === currentEp.dramaId);

  useEffect(() => {
    // Reset video on index change
    if (videoRef.current) {
       videoRef.current.currentTime = 0;
       videoRef.current.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
    }
  }, [currentIdx]);

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
         videoRef.current.pause();
      } else {
         videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const handleDragEnd = async (e: any, info: any) => {
    const threshold = 100;
    const velocity = info.velocity.y;
    const offset = info.offset.y;

    if (offset < -threshold || velocity < -500) {
      if (currentIdx < mockEpisodes.length - 1) {
         await controls.start({ y: "-100%", transition: { duration: 0.3 } });
         setCurrentIdx(i => i + 1);
         controls.set({ y: "100%" });
         controls.start({ y: 0, transition: { duration: 0.3 } });
      } else {
         controls.start({ y: 0, transition: { type: "spring", stiffness: 300, damping: 20 } });
      }
    } else if (offset > threshold || velocity > 500) {
      if (currentIdx > 0) {
         await controls.start({ y: "100%", transition: { duration: 0.3 } });
         setCurrentIdx(i => i - 1);
         controls.set({ y: "-100%" });
         controls.start({ y: 0, transition: { duration: 0.3 } });
      } else {
         controls.start({ y: 0, transition: { type: "spring", stiffness: 300, damping: 20 } });
      }
    } else {
      controls.start({ y: 0, transition: { type: "spring", stiffness: 300, damping: 20 } });
    }
  };

  return (
    <div className="relative w-full h-screen bg-black text-white overflow-hidden touch-none">
      {/* Header */}
      <header className="absolute top-0 w-full z-50 px-4 pt-safe flex items-center justify-between pb-6 bg-gradient-to-b from-black/80 to-transparent pointer-events-none">
        <div className="flex items-center gap-4 pointer-events-auto mt-2">
          <button onClick={() => navigate(-1)} className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center backdrop-blur-md hover:bg-white/20 transition-colors cursor-pointer border border-white/10">
            <ChevronLeft className="w-6 h-6" />
          </button>
          <div className="flex flex-col drop-shadow-lg">
            <span className="text-sm font-bold tracking-tight">{drama?.title}</span>
            <span className="text-[10px] text-white/70 uppercase tracking-widest font-bold mt-0.5">Ep {currentEp.episodeNumber} / {drama?.episodes}</span>
          </div>
        </div>
        <button className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center backdrop-blur-md hover:bg-white/20 transition-colors cursor-pointer pointer-events-auto border border-white/10 mt-2">
          <MoreHorizontal className="w-5 h-5" />
        </button>
      </header>

      {/* Draggable Swipe Container */}
      <motion.div 
        className="w-full h-full cursor-pointer relative"
        drag="y"
        dragConstraints={{ top: 0, bottom: 0 }}
        onDragEnd={handleDragEnd}
        animate={controls}
        onClick={togglePlay}
      >
         <video 
           ref={videoRef}
           src={currentEp.videoUrl}
           className="w-full h-full object-cover"
           loop
           playsInline
         />
         
         <AnimatePresence>
            {!isPlaying && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.2 }}
                className="absolute inset-0 flex items-center justify-center bg-black/20 pointer-events-none"
              >
                 <Play className="w-20 h-20 text-white/80 fill-white/80 drop-shadow-2xl" />
              </motion.div>
            )}
         </AnimatePresence>
      </motion.div>

      {/* Side Actions */}
      <div className="absolute right-4 bottom-32 z-40 flex flex-col items-center gap-6 pointer-events-none">
         <div className="relative pointer-events-auto cursor-pointer transition-transform hover:scale-105 active:scale-95 mb-2">
            <div className="w-12 h-12 rounded-full border-2 border-white/20 flex items-center justify-center bg-black/40 backdrop-blur-md pb-1">
               <span className="font-bold text-lg">Z</span>
            </div>
            <button className="absolute -bottom-2.5 left-1/2 -translate-x-1/2 w-6 h-6 bg-[#FF4D00] rounded-full flex items-center justify-center border-2 border-black">
               <Plus className="w-3.5 h-3.5 text-white" />
            </button>
         </div>
         
         <div className="flex flex-col items-center gap-1.5 pointer-events-auto cursor-pointer transition-transform hover:scale-105 active:scale-95">
            <div className="w-11 h-11 bg-white/10 rounded-full flex items-center justify-center backdrop-blur-md border border-white/10">
               <Heart className="w-6 h-6 text-white fill-white/20" />
            </div>
            <span className="text-[10px] font-bold drop-shadow-md">{currentEp.likes}</span>
         </div>
         
         <div className="flex flex-col items-center gap-1.5 pointer-events-auto cursor-pointer transition-transform hover:scale-105 active:scale-95">
            <div className="w-11 h-11 bg-white/10 rounded-full flex items-center justify-center backdrop-blur-md border border-white/10">
               <MessageCircle className="w-6 h-6 text-white fill-white/20" />
            </div>
            <span className="text-[10px] font-bold drop-shadow-md">{currentEp.comments}</span>
         </div>
         
         <div className="flex flex-col items-center gap-1.5 pointer-events-auto cursor-pointer transition-transform hover:scale-105 active:scale-95">
            <div className="w-11 h-11 bg-white/10 rounded-full flex items-center justify-center backdrop-blur-md border border-white/10">
               <Share2 className="w-6 h-6 text-white fill-white/20" />
            </div>
            <span className="text-[10px] font-bold drop-shadow-md">Share</span>
         </div>
      </div>

      {/* Bottom Info */}
      <div className="absolute bottom-0 w-full px-4 pb-safe pt-32 bg-gradient-to-t from-black via-black/80 to-transparent z-30 pointer-events-none">
        <div className="flex items-end justify-between pb-6">
           <div className="flex-1 pr-16 bg-transparent pointer-events-auto">
              <h2 className="text-xl font-black drop-shadow-2xl tracking-tight mb-2">
                 {drama?.title} <span className="text-[10px] font-bold tracking-widest uppercase bg-[#FF4D00] text-white px-2 py-0.5 rounded-sm ml-2 align-middle border border-[#ff4d00]">Ep {currentEp.episodeNumber}</span>
              </h2>
              <p className="text-xs text-white/70 mt-1 line-clamp-2 drop-shadow-md font-medium leading-relaxed">
                 <span className="text-white font-bold">{currentEp.title}</span> — When the truth is finally revealed, will she choose revenge or forgiveness? Find out in this thrilling episode.
              </p>
           </div>
        </div>
        <div className="absolute bottom-0 left-0 w-full h-1 bg-white/20">
            <div className="h-full bg-[#FF4D00] w-[65%]" />
        </div>
      </div>
    </div>
  );
}
