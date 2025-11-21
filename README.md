# Nexus Agent Control Interface

![Nexus Control Center](https://replit.com/public/images/opengraph.png)

A futuristic, high-fidelity dashboard designed for monitoring and controlling autonomous local desktop agents. This interface serves as the visual command center for an AI agent capable of operating a Windows machine.

## 🚀 Features

- **Command Center**: Natural language input for issuing agent commands
- **Live Desktop Feed**: Simulated real-time view of the remote desktop environment
- **System Telemetry**: Real-time monitoring of CPU, Memory, and Network latency
- **Activity Log**: Comprehensive audit trail of agent actions and decisions
- **App Sidebar**: Quick access to managed applications

## 🛠️ Tech Stack

- **Frontend**: React, TypeScript, Vite
- **Styling**: Tailwind CSS v4, Framer Motion
- **Icons**: Lucide React
- **Fonts**: JetBrains Mono, Space Grotesk

## 🏗️ Project Structure

```
├── client/             # Frontend application code
│   ├── src/
│   │   ├── components/ # Reusable UI components
│   │   ├── pages/      # Route pages
│   │   └── lib/        # Utilities
│   └── index.html      # Entry point
├── server/             # Backend server (Mock/Prototype)
└── shared/             # Shared types and schemas
```

## 💻 Getting Started

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev:client
   ```

## 📄 License

MIT
