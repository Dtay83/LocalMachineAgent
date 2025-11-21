import { Activity, Cpu, Zap, Wifi } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { motion } from "framer-motion";

export function AgentStatus() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-panel rounded-xl p-6 w-full space-y-6"
      data-testid="agent-status-panel"
    >
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-medium text-muted-foreground tracking-wider">SYSTEM STATUS</h2>
        <div className="flex items-center gap-2 text-primary animate-pulse" data-testid="status-indicator">
          <div className="w-2 h-2 rounded-full bg-primary shadow-[0_0_10px_var(--color-primary)]" />
          <span className="text-xs font-bold tracking-widest">ONLINE</span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span className="flex items-center gap-1"><Cpu size={12} /> CPU LOAD</span>
            <span data-testid="cpu-value">12%</span>
          </div>
          <Progress value={12} className="h-1 bg-white/5" indicatorClassName="bg-primary shadow-[0_0_10px_var(--color-primary)]" />
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span className="flex items-center gap-1"><Zap size={12} /> MEMORY</span>
            <span data-testid="memory-value">4.2 GB</span>
          </div>
          <Progress value={34} className="h-1 bg-white/5" indicatorClassName="bg-chart-2" />
        </div>
      </div>

      <div className="pt-2 border-t border-white/5 grid grid-cols-2 gap-4">
         <div className="flex items-center gap-3 p-2 rounded-lg bg-white/5">
            <div className="p-2 rounded bg-primary/10 text-primary">
              <Activity size={16} />
            </div>
            <div>
              <div className="text-[10px] text-muted-foreground uppercase tracking-wider">Tasks</div>
              <div className="text-sm font-mono font-bold" data-testid="active-tasks">3 Active</div>
            </div>
         </div>
         <div className="flex items-center gap-3 p-2 rounded-lg bg-white/5">
            <div className="p-2 rounded bg-chart-2/10 text-chart-2">
              <Wifi size={16} />
            </div>
            <div>
              <div className="text-[10px] text-muted-foreground uppercase tracking-wider">Latency</div>
              <div className="text-sm font-mono font-bold" data-testid="latency-value">24ms</div>
            </div>
         </div>
      </div>
    </motion.div>
  );
}
