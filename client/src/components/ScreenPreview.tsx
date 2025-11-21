import { motion } from "framer-motion";
import { Maximize2, MoreHorizontal } from "lucide-react";
import desktopImg from "@assets/generated_images/modern_desktop_interface_screenshot.png";

export function ScreenPreview() {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="glass-panel rounded-xl overflow-hidden relative group h-[400px] md:h-auto flex flex-col"
      data-testid="screen-preview-panel"
    >
      <div className="absolute top-0 left-0 right-0 h-10 bg-gradient-to-b from-black/80 to-transparent z-10 flex items-center justify-between px-4">
        <div className="flex items-center gap-2">
          <div className="bg-red-500/20 text-red-400 px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider border border-red-500/20 flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
            Live Feed
          </div>
          <span className="text-xs text-muted-foreground">1920x1080 • 60fps</span>
        </div>
        <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
           <button className="p-1.5 rounded hover:bg-white/10 text-white/70 transition-colors" title="Maximize">
             <Maximize2 size={14} />
           </button>
           <button className="p-1.5 rounded hover:bg-white/10 text-white/70 transition-colors" title="Options">
             <MoreHorizontal size={14} />
           </button>
        </div>
      </div>

      <div className="flex-1 relative bg-black/50 w-full h-full">
        {/* Scanline overlay */}
        <div className="absolute inset-0 pointer-events-none z-10 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_2px,3px_100%] opacity-20" />
        
        <img 
          src={desktopImg} 
          alt="Remote Desktop Preview" 
          className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-500"
          data-testid="desktop-preview-image"
        />
        
        {/* Grid overlay */}
        <div className="absolute inset-0 pointer-events-none border border-white/5 z-0" 
             style={{ backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.1) 1px, transparent 1px)', backgroundSize: '40px 40px' }} 
        />
      </div>
    </motion.div>
  );
}
