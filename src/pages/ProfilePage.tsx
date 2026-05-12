import { User, Settings, Crown, LayoutDashboard, History, Download, ChevronRight } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

export default function ProfilePage() {
  const menuItems = [
    { icon: History, label: "Watch History" },
    { icon: Download, label: "Downloads" },
    { icon: LayoutDashboard, label: "Admin Panel" },
    { icon: Settings, label: "Settings" },
  ];

  return (
    <div className="flex flex-col min-h-full bg-transparent text-white pb-20 relative z-10">
      <div className="relative pt-safe bg-gradient-to-b from-[#1A1A1A] to-transparent px-6 pb-8 pt-12 border-b border-white/5">
         <div className="flex items-center gap-6">
            <div className="relative">
              <Avatar className="w-24 h-24 border-[3px] border-[#FF4D00] shadow-[0_0_20px_rgba(255,77,0,0.4)]">
                 <AvatarImage src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop" />
                 <AvatarFallback className="bg-[#111] text-white">JD</AvatarFallback>
              </Avatar>
              <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-[#FF4D00] text-[10px] font-bold px-2 py-0.5 rounded-sm tracking-widest border border-[#222]">
                 PRO
              </div>
            </div>
            <div className="flex flex-col">
               <h2 className="text-2xl font-black tracking-tight">Jane Doe</h2>
               <p className="text-[10px] font-bold uppercase tracking-widest text-[#FF4D00] mt-1 opacity-80">ID: ZUZU-98234</p>
               <div className="flex items-center gap-1.5 mt-2 bg-white/10 w-max px-3 py-1 rounded-full border border-white/20">
                 <Crown className="w-3.5 h-3.5 text-[#FFD700]" /> 
                 <span className="text-[10px] uppercase font-bold tracking-widest">VIP Member</span>
               </div>
            </div>
         </div>
      </div>
      
      <div className="px-6 flex flex-col gap-3 mt-6">
         {menuItems.map((item, i) => (
            <button key={i} className="flex items-center justify-between p-5 bg-white/5 hover:bg-white/10 rounded-2xl transition-colors border border-white/10 backdrop-blur-md">
                <div className="flex items-center gap-4">
                   <item.icon className="w-5 h-5 text-white/60" />
                   <span className="font-bold text-sm tracking-tight">{item.label}</span>
                </div>
                <ChevronRight className="w-5 h-5 text-white/40" />
            </button>
         ))}
         
         <button className="mt-8 text-white/40 text-[10px] uppercase tracking-widest font-bold hover:text-[#FF4D00] transition-colors py-4">
            Sign Out
         </button>
      </div>
    </div>
  );
}
