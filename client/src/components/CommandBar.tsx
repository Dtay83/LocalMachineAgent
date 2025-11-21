import { Send, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";

export function CommandBar() {
  const [input, setInput] = useState("");
  const [isFocused, setIsFocused] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Logic would go here
    setInput("");
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full"
    >
      <form onSubmit={handleSubmit} className={`relative group transition-all duration-300 ${isFocused ? 'scale-[1.01]' : ''}`}>
        <div className={`absolute inset-0 rounded-xl bg-gradient-to-r from-primary/20 via-chart-2/20 to-primary/20 blur-xl opacity-0 transition-opacity duration-500 ${isFocused ? 'opacity-100' : ''}`} />
        
        <div className="glass-panel rounded-xl flex items-center p-2 relative z-10">
          <div className="pl-4 pr-2 text-primary">
            <Sparkles size={20} className={isFocused ? "animate-pulse" : ""} />
          </div>
          
          <input 
            type="text" 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            placeholder="Ask Nexus to do something..."
            className="flex-1 bg-transparent border-none focus:ring-0 text-lg font-light placeholder:text-white/20 h-12"
            data-testid="command-input"
          />
          
          <button 
            type="submit"
            className="p-3 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-colors shadow-[0_0_15px_var(--color-primary)] hover:shadow-[0_0_25px_var(--color-primary)]"
            data-testid="command-submit"
          >
            <Send size={18} />
          </button>
        </div>
      </form>
      
      <div className="flex gap-2 mt-3 px-2 overflow-x-auto pb-2 no-scrollbar">
        {["Open Chrome", "Check Emails", "Analyze Excel Data", "Organize Files"].map((cmd) => (
          <button 
            key={cmd}
            onClick={() => setInput(cmd)}
            className="text-xs py-1.5 px-3 rounded-full bg-white/5 hover:bg-white/10 border border-white/5 hover:border-primary/30 transition-all whitespace-nowrap text-muted-foreground hover:text-primary"
            data-testid={`quick-cmd-${cmd.replace(/\s+/g, '-').toLowerCase()}`}
          >
            {cmd}
          </button>
        ))}
      </div>
    </motion.div>
  );
}
