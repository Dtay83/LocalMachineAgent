import { 
  LayoutGrid, 
  Chrome, 
  FileSpreadsheet, 
  Code2, 
  MessageSquare, 
  FolderOpen,
  Settings,
  LogOut
} from "lucide-react";
import { motion } from "framer-motion";
import { 
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

const apps = [
  { id: "dash", icon: LayoutGrid, label: "Dashboard", active: true },
  { id: "chrome", icon: Chrome, label: "Browser" },
  { id: "excel", icon: FileSpreadsheet, label: "Excel" },
  { id: "code", icon: Code2, label: "VS Code" },
  { id: "chat", icon: MessageSquare, label: "Slack" },
  { id: "files", icon: FolderOpen, label: "Files" },
];

export function AppSidebar() {
  return (
    <motion.div 
      initial={{ x: -50, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      className="w-16 border-r border-white/10 bg-card/30 backdrop-blur-xl flex flex-col items-center py-6 gap-6 h-full"
      data-testid="app-sidebar"
    >
      <div className="w-8 h-8 rounded bg-primary flex items-center justify-center text-primary-foreground font-black text-lg shadow-[0_0_15px_var(--color-primary)] mb-4">
        N
      </div>

      <div className="flex-1 flex flex-col gap-4 w-full px-2">
        {apps.map((app) => (
          <Tooltip key={app.id}>
            <TooltipTrigger asChild>
              <button 
                className={`
                  w-10 h-10 rounded-lg flex items-center justify-center transition-all duration-300 relative group
                  ${app.active 
                    ? 'bg-white/10 text-primary shadow-[inset_0_0_10px_rgba(255,255,255,0.05)]' 
                    : 'text-muted-foreground hover:text-foreground hover:bg-white/5'
                  }
                `}
                data-testid={`sidebar-app-${app.id}`}
              >
                <app.icon size={20} strokeWidth={app.active ? 2.5 : 2} />
                {app.active && (
                  <motion.div 
                    layoutId="active-pill"
                    className="absolute left-0 top-2 bottom-2 w-0.5 bg-primary rounded-r-full"
                  />
                )}
              </button>
            </TooltipTrigger>
            <TooltipContent side="right" className="bg-popover border-white/10 text-popover-foreground">
              <p>{app.label}</p>
            </TooltipContent>
          </Tooltip>
        ))}
      </div>

      <div className="flex flex-col gap-4 px-2 mt-auto">
        <button className="w-10 h-10 rounded-lg flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-white/5 transition-all">
          <Settings size={20} />
        </button>
        <button className="w-10 h-10 rounded-lg flex items-center justify-center text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-all">
          <LogOut size={20} />
        </button>
      </div>
    </motion.div>
  );
}
