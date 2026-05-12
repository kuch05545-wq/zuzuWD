import { Gift, Coins } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function RewardsPage() {
  return (
    <div className="flex flex-col min-h-full bg-transparent text-white pb-20">
      <header className="px-6 pt-safe pb-4 flex justify-between items-center bg-black/40 backdrop-blur-xl border-b border-white/10 z-20">
        <h1 className="text-xl font-bold tracking-tighter">Rewards</h1>
        <div className="flex items-center gap-1 bg-white/5 px-3 py-1.5 rounded-full border border-white/10">
           <Coins className="w-4 h-4 text-[#FFD700]" />
           <span className="font-bold text-sm tracking-widest text-[#FFD700]">1,420</span>
        </div>
      </header>
      
      <div className="p-6 flex flex-col gap-6 relative z-10">
         {/* Daily Login */}
         <div className="mt-2 h-24 bg-gradient-to-r from-[#1A1A1A] to-[#251205] border border-white/5 rounded-2xl flex items-center px-6 gap-4 overflow-hidden relative shadow-2xl">
          <div className="w-12 h-12 bg-[#FF8000]/20 rounded-full flex items-center justify-center text-2xl z-10 shrink-0 shadow-[0_0_15px_rgba(255,128,0,0.4)]">🎁</div>
          <div className="flex-1 z-10">
            <h4 className="font-bold text-sm">Daily Reward Ready!</h4>
            <p className="text-[10px] opacity-60">Claim 50 free coins for the next episode.</p>
          </div>
          <button className="bg-white text-black px-4 py-2 rounded-full font-bold text-[10px] shadow-lg hover:bg-[#FF4D00] hover:text-white transition-colors z-10 shrink-0">CLAIM NOW</button>
         </div>
         
         <div>
            <h3 className="font-bold text-lg mb-4 tracking-tight">Daily Tasks</h3>
            <div className="flex flex-col gap-3">
               {[
                  { title: "Watch 3 Episodes", reward: 20, done: false },
                  { title: "Share a Drama", reward: 15, done: true },
                  { title: "Invite a Friend", reward: 100, done: false },
               ].map((task, i) => (
                  <div key={i} className="flex items-center justify-between bg-white/5 p-5 rounded-2xl border border-white/10 hover:bg-white/10 transition-colors">
                     <div className="flex flex-col gap-1.5">
                        <span className="font-bold text-sm tracking-tight">{task.title}</span>
                        <div className="flex items-center gap-1 text-[#FFD700] text-xs font-bold">
                           <Coins className="w-3.5 h-3.5" />
                           +{task.reward}
                        </div>
                     </div>
                     <Button size="sm" variant={task.done ? "secondary" : "default"} className={task.done ? "opacity-40 bg-zinc-800 text-white" : "bg-[#FF4D00] text-white hover:bg-white hover:text-black rounded-full font-bold text-xs"}>
                        {task.done ? "COMPLETED" : "GO"}
                     </Button>
                  </div>
               ))}
            </div>
         </div>
      </div>
    </div>
  );
}
