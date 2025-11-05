import React, { useEffect, useState } from "react";

export default function App() {
  const [logs, setLogs] = useState([]);
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState("Initializing...");

  const stages = [
    { label: "Checking out repository...", delay: 1000 },
    { label: "Setting up Node.js environment...", delay: 1200 },
    { label: "Installing dependencies...", delay: 1800 },
    { label: "Running automated tests...", delay: 2000 },
    { label: "Building React application...", delay: 1500 },
    { label: "Optimizing build artifacts...", delay: 1300 },
    { label: "Deploying to GitHub Pages...", delay: 2200 },
    { label: "✅ Pipeline completed successfully!", delay: 1000 },
  ];

  useEffect(() => {
    let i = 0;
    const runLogs = async () => {
      for (const stage of stages) {
        setStatus(stage.label);
        setLogs((prev) => [...prev, `$ ${stage.label}`]);
        setProgress(((i + 1) / stages.length) * 100);
        await new Promise((res) => setTimeout(res, stage.delay));

        // Add realistic sub-logs
        const subLogs = [
          "✔️ Action executed successfully",
          "ℹ️ Fetching dependencies...",
          "🔧 Running step...",
          "✅ Completed",
        ];
        const random = subLogs[Math.floor(Math.random() * subLogs.length)];
        setLogs((prev) => [...prev, `> ${random}`]);
        i++;
      }
    };
    runLogs();
  }, []);

  return (
    <div className="h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 p-4 overflow-hidden">
      <div className="h-full max-w-6xl mx-auto flex flex-col">
        {/* Modern Header with Developer Info */}
        <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-4 border border-white/20 shadow-2xl mb-4 flex-shrink-0">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-cyan-400 rounded-xl flex items-center justify-center">
                <span className="text-xl">⚙️</span>
              </div>
              <div>
                <h1 className="text-lg font-bold text-white">
                  CI/CD Pipeline Simulation
                </h1>
                <p className="text-blue-200 text-xs">
                  Automated Build, Test & Deploy using GitHub Actions
                </p>
              </div>
            </div>
            
            <div className={`px-3 py-1 rounded-full font-semibold text-xs ${
              status.includes("completed") 
                ? "bg-green-500/20 text-green-300 border border-green-500/30" 
                : "bg-blue-500/20 text-blue-300 border border-blue-500/30"
            }`}>
              {status.includes("completed") ? "✅ Completed" : "🔄 Running"}
            </div>
          </div>

          {/* Developer Info */}
          <div className="flex items-center gap-3 text-xs">
            <div className="flex items-center gap-2 bg-white/5 px-2 py-1 rounded-lg">
              <div className="w-4 h-4 bg-blue-500 rounded-full flex items-center justify-center">
                <svg className="w-2 h-2 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </div>
              <span className="text-white font-medium">Kapil Thakur</span>
            </div>
            
            <div className="flex items-center gap-2 bg-white/5 px-2 py-1 rounded-lg">
              <svg className="w-3 h-3 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
              </svg>
              <span className="text-cyan-300 font-mono">24BCS80042</span>
            </div>
            
            <div className="flex items-center gap-2 bg-white/5 px-2 py-1 rounded-lg">
              <svg className="w-3 h-3 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              <span className="text-purple-300">
                Mentor: <span className="font-medium text-white">Mayank Sharma</span>
              </span>
            </div>

            <div className="flex items-center gap-2 bg-white/5 px-2 py-1 rounded-lg">
              <svg className="w-3 h-3 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
              <span className="text-green-300">Section 625 • Group A</span>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 grid grid-cols-3 gap-4 mb-4 min-h-0">
          {/* Progress & Status */}
          <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-4 border border-white/20 shadow-2xl flex flex-col">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-6 h-6 bg-blue-500/20 rounded-lg flex items-center justify-center">
                <span className="text-sm">📊</span>
              </div>
              <h2 className="font-bold text-white text-sm">Pipeline Progress</h2>
            </div>
            
            {/* Progress Circle */}
            <div className="flex-1 flex items-center justify-center">
              <div className="relative w-32 h-32">
                <svg className="w-full h-full" viewBox="0 0 100 100">
                  {/* Background Circle */}
                  <circle
                    cx="50"
                    cy="50"
                    r="40"
                    stroke="rgba(255,255,255,0.1)"
                    strokeWidth="8"
                    fill="none"
                  />
                  {/* Progress Circle */}
                  <circle
                    cx="50"
                    cy="50"
                    r="40"
                    stroke="url(#gradient)"
                    strokeWidth="8"
                    fill="none"
                    strokeLinecap="round"
                    strokeDasharray="251.2"
                    strokeDashoffset={251.2 - (progress / 100) * 251.2}
                    transform="rotate(-90 50 50)"
                  />
                  <defs>
                    <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#3b82f6" />
                      <stop offset="100%" stopColor="#06b6d4" />
                    </linearGradient>
                  </defs>
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-2xl font-bold text-white">{Math.round(progress)}%</span>
                </div>
              </div>
            </div>

            {/* Current Status */}
            <div className="text-center">
              <div className={`text-sm font-semibold mb-1 ${
                status.includes("✅") ? "text-green-400" : "text-amber-400"
              }`}>
                {status}
              </div>
              <div className="text-xs text-blue-300">
                {stages.findIndex(s => s.label === status) + 1} of {stages.length} stages
              </div>
            </div>
          </div>

          {/* Terminal Window */}
          <div className="col-span-2 bg-white/10 backdrop-blur-xl rounded-2xl p-4 border border-white/20 shadow-2xl flex flex-col">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-6 h-6 bg-green-500/20 rounded-lg flex items-center justify-center">
                <span className="text-sm">🖥️</span>
              </div>
              <h2 className="font-bold text-white text-sm">Build Logs</h2>
              <span className="text-xs text-green-300 bg-green-500/20 px-1.5 py-0.5 rounded-full">Live</span>
            </div>
            
            <div className="flex-1 bg-slate-900/80 rounded-lg border border-slate-700 overflow-hidden">
              <div className="bg-slate-800 text-slate-300 text-xs px-3 py-2 flex justify-between items-center border-b border-slate-700">
                <span>GitHub Actions — Build Logs</span>
                <span className={`font-semibold ${
                  status.includes("completed") ? "text-green-400" : "text-amber-400"
                }`}>
                  {status.includes("completed") ? "COMPLETED" : "RUNNING"}
                </span>
              </div>
              <div className="p-3 h-64 overflow-y-auto font-mono text-xs space-y-1">
                {logs.map((log, index) => (
                  <div 
                    key={index} 
                    className={`whitespace-pre-wrap ${
                      log.includes("✅") ? "text-green-400" :
                      log.includes("✔️") ? "text-green-400" :
                      log.includes("ℹ️") ? "text-blue-400" :
                      log.includes("🔧") ? "text-amber-400" :
                      log.startsWith("$") ? "text-cyan-400 font-semibold" :
                      "text-gray-300"
                    }`}
                  >
                    {log}
                  </div>
                ))}
                {!status.includes("completed") && (
                  <div className="flex items-center gap-2 text-amber-400">
                    <div className="w-1.5 h-1.5 bg-amber-400 rounded-full animate-pulse"></div>
                    Processing...
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Pipeline Stages */}
        <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-4 border border-white/20 shadow-2xl flex-shrink-0">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-6 h-6 bg-purple-500/20 rounded-lg flex items-center justify-center">
              <span className="text-sm">🔧</span>
            </div>
            <h2 className="font-bold text-white text-sm">Pipeline Stages</h2>
          </div>
          
          <div className="grid grid-cols-4 gap-2">
            {stages.map((stage, index) => {
              const currentStageIndex = stages.findIndex(s => s.label === status);
              const isCompleted = index < currentStageIndex;
              const isCurrent = index === currentStageIndex;
              const isPending = index > currentStageIndex;
              
              return (
                <div
                  key={index}
                  className={`p-2 rounded-lg border text-xs text-center transition-all duration-300 ${
                    isCompleted
                      ? "bg-green-500/20 border-green-500/30 text-green-300"
                      : isCurrent
                      ? "bg-amber-500/20 border-amber-500/30 text-amber-300 animate-pulse"
                      : "bg-white/5 border-white/10 text-gray-400"
                  }`}
                >
                  <div className="font-semibold mb-1">
                    {isCompleted ? "✅" : isCurrent ? "🔄" : "⏳"}
                  </div>
                  <div className="leading-tight">
                    {stage.label.replace("...", "").replace("✅ ", "")}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}