import { Terminal, CheckCircle2, Clock, AlertCircle } from "lucide-react";
import { motion } from "framer-motion";
import { ScrollArea } from "@/components/ui/scroll-area";

const logs = [
  { id: 1, type: "info", message: "Initializing desktop environment...", time: "10:42:01" },
  { id: 2, type: "success", message: "Connected to Local Host (Win11-Desktop)", time: "10:42:03" },
  { id: 3, type: "info", message: "Scanning for active applications...", time: "10:42:05" },
  { id: 4, type: "active", message: "Waiting for user command...", time: "10:42:10" },
];

export function ActivityFeed() {
  return (
    <div className="glass-panel rounded-xl p-0 flex flex-col h-full overflow-hidden" data-testid="activity-feed-panel">
      <div className="p-4 border-b border-white/5 flex items-center justify-between bg-black/20">
        <div className="flex items-center gap-2">
          <Terminal size={16} className="text-chart-2" />
          <h3 className="text-sm font-medium tracking-wide">ACTIVITY LOG</h3>
        </div>
        <span className="w-2 h-2 rounded-full bg-chart-2 animate-pulse" />
      </div>
      
      <ScrollArea className="flex-1 p-4 font-mono text-sm">
        <div className="space-y-4">
          {logs.map((log, i) => (
            <motion.div 
              key={log.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              className="flex gap-3 group"
              data-testid={`log-entry-${log.id}`}
            >
              <span className="text-xs text-muted-foreground/50 select-none w-14 shrink-0">{log.time}</span>
              <div className="flex-1 space-y-1">
                <div className="flex items-start gap-2">
                  {log.type === 'success' && <CheckCircle2 size={14} className="text-green-400 mt-0.5 shrink-0" />}
                  {log.type === 'info' && <Clock size={14} className="text-blue-400 mt-0.5 shrink-0" />}
                  {log.type === 'active' && <span className="w-3.5 h-3.5 mt-0.5 shrink-0 flex items-center justify-center"><span className="w-1.5 h-1.5 bg-primary rounded-full animate-pulse" /></span>}
                  
                  <span className={`
                    ${log.type === 'success' ? 'text-green-400/90' : ''}
                    ${log.type === 'active' ? 'text-primary font-bold' : 'text-muted-foreground'}
                  `}>
                    {log.message}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
          
          {/* Fake cursor */}
          <div className="flex gap-3 pt-2 opacity-50">
            <span className="text-xs text-muted-foreground/30 w-14 shrink-0">10:42:12</span>
            <span className="w-2 h-4 bg-primary/50 animate-pulse" />
          </div>
        </div>
      </ScrollArea>
    </div>
  );
}
