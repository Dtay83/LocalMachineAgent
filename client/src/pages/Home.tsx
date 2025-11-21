import { AgentStatus } from "@/components/AgentStatus";
import { CommandBar } from "@/components/CommandBar";
import { ActivityFeed } from "@/components/ActivityFeed";
import { ScreenPreview } from "@/components/ScreenPreview";
import { AppSidebar } from "@/components/AppSidebar";

export default function Home() {
  return (
    <div className="flex h-screen w-full overflow-hidden bg-background text-foreground selection:bg-primary/30">
      <AppSidebar />
      
      <main className="flex-1 flex flex-col h-full overflow-hidden relative">
        {/* Header */}
        <header className="h-16 border-b border-white/5 flex items-center justify-between px-8 bg-black/20 backdrop-blur-sm z-10">
          <div>
            <h1 className="text-xl font-bold tracking-tight flex items-center gap-2">
              <span className="text-primary">NEXUS</span>
              <span className="font-light text-muted-foreground">CONTROL//CENTER</span>
            </h1>
          </div>
          <div className="flex items-center gap-4 text-xs font-mono text-muted-foreground">
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/5">
              <div className="w-2 h-2 rounded-full bg-green-500" />
              LOCAL_MACHINE_01
            </div>
            <span>v2.4.0-beta</span>
          </div>
        </header>

        <div className="flex-1 p-6 grid grid-cols-12 gap-6 overflow-y-auto">
          {/* Left Column - Controls & Status */}
          <div className="col-span-12 lg:col-span-4 flex flex-col gap-6 h-full">
            <AgentStatus />
            <CommandBar />
            <div className="flex-1 min-h-[300px]">
              <ActivityFeed />
            </div>
          </div>

          {/* Right Column - Main View */}
          <div className="col-span-12 lg:col-span-8 flex flex-col h-full">
            <div className="flex-1 min-h-[500px]">
              <ScreenPreview />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
