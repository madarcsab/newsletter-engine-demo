import React from 'react';
import { Mail, CheckCircle2, TrendingUp, DollarSign } from 'lucide-react';

export default function Dashboard({ pendingCount, approvedCount }) {
  const stats = [
    {
      title: "Total Processed",
      value: approvedCount + pendingCount + 263,
      change: "+12.4% from last week",
      icon: Mail,
      color: "text-blue-400"
    },
    {
      title: "Pending Curation",
      value: pendingCount,
      change: "Items needing review",
      icon: Mail,
      color: "text-amber-400"
    },
    {
      title: "Approved Library",
      value: approvedCount,
      change: "Ready to synthesize",
      icon: CheckCircle2,
      color: "text-emerald-400"
    },
    {
      title: "Pipeline Cost (MTD)",
      value: "$14.28",
      change: "Gemini + OpenAI Batch",
      icon: DollarSign,
      color: "text-purple-400"
    }
  ];

  const recentLogs = [
    { id: 1, event: "Ingested Gmail", details: "TLDR AI: Gemini 1.5 Flash updates", time: "10 mins ago", status: "Success" },
    { id: 2, event: "Ingested Gmail", details: "Huberman Lab: Cortisol Protocols", time: "2 hours ago", status: "Success" },
    { id: 3, event: "Ingested Gmail", details: "Milk Road: SaaS valuations stabilize", time: "4 hours ago", status: "Success" },
    { id: 4, event: "Archived Sync", details: "iCloud Backlog Sweep: 2025 AI folder", time: "1 day ago", status: "Success" }
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-semibold tracking-tight text-zinc-50">Curation Dashboard</h1>
        <p className="text-zinc-400 text-sm mt-1">Real-time status of your newsletter processing and database growth.</p>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, idx) => (
          <div key={idx} className="bg-darkCard border border-darkBorder p-5 rounded-xl hover:border-zinc-700 transition duration-300">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-zinc-400 text-xs font-medium uppercase tracking-wider">{stat.title}</p>
                <h3 className="text-2xl font-bold mt-2 text-zinc-50">{stat.value}</h3>
              </div>
              <div className={`p-2 bg-zinc-800/40 rounded-lg ${stat.color}`}>
                <stat.icon size={20} />
              </div>
            </div>
            <p className="text-zinc-400 text-xs mt-3 flex items-center gap-1">
              <TrendingUp size={12} className="text-emerald-500" />
              {stat.change}
            </p>
          </div>
        ))}
      </div>

      {/* Grid: Volume Chart and Ingestion Log */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* SVG Chart Panel */}
        <div className="lg:col-span-2 bg-darkCard border border-darkBorder p-6 rounded-xl">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-sm font-semibold text-zinc-200 uppercase tracking-wider">Curation Volume (7 Days)</h3>
            <span className="text-xs text-zinc-400">Total: 134 items parsed</span>
          </div>
          <div className="h-64 w-full flex items-end justify-between px-2 pt-6">
            {/* Simple SVG Chart Representation */}
            <div className="w-full flex items-end justify-between h-48 border-b border-zinc-800 pb-2">
              {[12, 19, 15, 25, 22, 18, 30].map((val, i) => (
                <div key={i} className="flex flex-col items-center gap-2 group w-full">
                  {/* Tooltip */}
                  <span className="text-xs text-zinc-300 opacity-0 group-hover:opacity-100 transition duration-200">
                    {val}
                  </span>
                  {/* Bar */}
                  <div 
                    className="w-8 bg-zinc-800 group-hover:bg-indigo-500 rounded-t transition duration-300 cursor-pointer"
                    style={{ height: `${(val / 35) * 100}%` }}
                  />
                  {/* Date label */}
                  <span className="text-[10px] text-zinc-500 mt-1">
                    {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"][i]}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Recent logs feed */}
        <div className="bg-darkCard border border-darkBorder p-6 rounded-xl flex flex-col justify-between">
          <div>
            <h3 className="text-sm font-semibold text-zinc-200 uppercase tracking-wider mb-4">Ingestion Activity Feed</h3>
            <div className="space-y-4">
              {recentLogs.map((log) => (
                <div key={log.id} className="flex items-start gap-3 text-xs border-b border-zinc-800/40 pb-3 last:border-0 last:pb-0">
                  <div className="w-2 h-2 rounded-full bg-emerald-500 mt-1.5 shrink-0" />
                  <div>
                    <div className="flex justify-between w-full">
                      <span className="font-medium text-zinc-200">{log.event}</span>
                      <span className="text-[10px] text-zinc-500">{log.time}</span>
                    </div>
                    <p className="text-zinc-400 mt-0.5">{log.details}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <button className="text-xs text-zinc-400 hover:text-zinc-200 transition font-medium mt-4 pt-4 border-t border-zinc-800">
            View full pipeline logs →
          </button>
        </div>
      </div>
    </div>
  );
}
