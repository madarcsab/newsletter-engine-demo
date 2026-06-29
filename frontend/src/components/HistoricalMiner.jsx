import React, { useState, useEffect, useRef } from 'react';
import { Shield, Play, Pause, RotateCcw, Terminal, AlertCircle, DollarSign, Database } from 'lucide-react';

export default function HistoricalMiner() {
  const [running, setRunning] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentFolder, setCurrentFolder] = useState('Archive/AI');
  const [totalEmails, setTotalEmails] = useState(2450);
  const [processedCount, setProcessedCount] = useState(0);
  const [apiCost, setApiCost] = useState(0.00);
  const [logs, setLogs] = useState([]);
  
  const terminalEndRef = useRef(null);

  // Form states
  const [icloudEmail, setIcloudEmail] = useState('user@icloud.com');
  const [appPassword, setAppPassword] = useState('xxxx-xxxx-xxxx-xxxx');
  const [batchSize, setBatchSize] = useState(50);

  // Auto-scroll terminal logs
  useEffect(() => {
    if (terminalEndRef.current) {
      terminalEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [logs]);

  // Handle simulation run loops
  useEffect(() => {
    let interval = null;
    if (running) {
      interval = setInterval(() => {
        setProcessedCount(prev => {
          const next = prev + Math.floor(Math.random() * 8) + 2;
          if (next >= totalEmails) {
            setRunning(false);
            setProgress(100);
            addLog(`[SYSTEM] Historical sweep completed. 2,450 emails parsed successfully. 0 errors logged.`);
            return totalEmails;
          }
          
          // Cost calculation: $0.0001 per email parsed with Gemini 1.5 Flash
          setApiCost(prevCost => prevCost + 0.0007);
          setProgress(Math.floor((next / totalEmails) * 100));
          
          // Add random parsing log
          const mockSubjects = [
            "Weekly AI Digest #24: Building prompt frameworks",
            "Huberman lab insights: Sauna duration limits",
            "The Milk Road: Silicon Valley Bank financing updates",
            "TLDR AI: Claude 3.5 structured coding mode",
            "FoundMyFitness: Cryotherapy cold shock proteins data",
            "SaaS Index: Public comps drop to 6x multiple",
            "Gemini Developer newsletter: structured outputs guide"
          ];
          const randomSub = mockSubjects[Math.floor(Math.random() * mockSubjects.length)];
          addLog(`[LLM] Processed email ${next}/${totalEmails}: "${randomSub}" -> Embedded -> Pushed to Airtable.`);
          
          return next;
        });
      }, 1000);
    } else {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [running, totalEmails]);

  const addLog = (msg) => {
    const time = new Date().toLocaleTimeString();
    setLogs(prev => [...prev, `[${time}] ${msg}`]);
  };

  const handleStart = () => {
    if (processedCount === totalEmails) {
      setProcessedCount(0);
      setProgress(0);
      setApiCost(0.00);
      setLogs([]);
    }
    
    setRunning(true);
    addLog(`[IMAP] Connecting to imap.mail.me.com:993...`);
    addLog(`[IMAP] Logged in successfully with App-Specific Password for ${icloudEmail}`);
    addLog(`[IMAP] Scanning folder "${currentFolder}"...`);
    addLog(`[SYSTEM] Starting historical sweep. Local cache: sqlite_backlog.db.`);
  };

  const handlePause = () => {
    setRunning(false);
    addLog(`[SYSTEM] Historical sweep paused by user. Progress saved in local cache.`);
  };

  const handleReset = () => {
    setRunning(false);
    setProgress(0);
    setProcessedCount(0);
    setApiCost(0.00);
    setLogs([]);
    addLog(`[SYSTEM] Caches cleared. Ready to start.`);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-semibold tracking-tight text-zinc-50">Historical Archive Sweep</h1>
        <p className="text-zinc-400 text-sm mt-1">Mine the 2-year iCloud newsletter folder archive cost-effectively into the relational database.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Side: Setup Parameters */}
        <div className="bg-darkCard border border-darkBorder rounded-xl p-5 space-y-4 lg:col-span-1">
          <div className="flex items-center gap-2 border-b border-darkBorder pb-3">
            <Shield size={16} className="text-indigo-400" />
            <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-200">iCloud Connection Parameters</h3>
          </div>

          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-[10px] font-semibold text-zinc-400 uppercase tracking-wider">iCloud Apple ID Email</label>
              <input 
                type="email" 
                value={icloudEmail}
                onChange={(e) => setIcloudEmail(e.target.value)}
                disabled={running}
                className="w-full bg-zinc-950 border border-darkBorder rounded-lg px-3 py-2 text-xs text-zinc-100 focus:outline-none focus:border-zinc-700 transition disabled:opacity-50"
              />
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-semibold text-zinc-400 uppercase tracking-wider">iCloud App-Specific Password</label>
              <input 
                type="password" 
                value={appPassword}
                onChange={(e) => setAppPassword(e.target.value)}
                disabled={running}
                className="w-full bg-zinc-950 border border-darkBorder rounded-lg px-3 py-2 text-xs text-zinc-100 focus:outline-none focus:border-zinc-700 transition disabled:opacity-50"
              />
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-semibold text-zinc-400 uppercase tracking-wider">Target Archive Folder</label>
              <select 
                value={currentFolder}
                onChange={(e) => setCurrentFolder(e.target.value)}
                disabled={running}
                className="w-full bg-zinc-950 border border-darkBorder rounded-lg p-2 text-xs text-zinc-300 focus:outline-none disabled:opacity-50"
              >
                <option value="Archive/AI">Archive/AI Newsletters</option>
                <option value="Archive/Health">Archive/Health Newsletters</option>
                <option value="Archive/Finance">Archive/Finance Newsletters</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-semibold text-zinc-400 uppercase tracking-wider">Batch Size (LLM Requests)</label>
              <input 
                type="number" 
                value={batchSize}
                onChange={(e) => setBatchSize(parseInt(e.target.value))}
                disabled={running}
                className="w-full bg-zinc-950 border border-darkBorder rounded-lg px-3 py-2 text-xs text-zinc-100 focus:outline-none focus:border-zinc-700 transition disabled:opacity-50"
              />
              <span className="text-[9px] text-zinc-500 block">Controls tokens per batch to prevent rate limits.</span>
            </div>
          </div>

          {/* Setup controllers */}
          <div className="flex gap-2 pt-2">
            {!running ? (
              <button 
                onClick={handleStart}
                className="flex-1 bg-indigo-600 hover:bg-indigo-500 text-zinc-50 py-2 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition"
              >
                <Play size={13} />
                Start Sweep
              </button>
            ) : (
              <button 
                onClick={handlePause}
                className="flex-1 bg-amber-600 hover:bg-amber-500 text-zinc-50 py-2 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition"
              >
                <Pause size={13} />
                Pause
              </button>
            )}
            <button 
              onClick={handleReset}
              disabled={running || logs.length === 0}
              className="bg-zinc-800 hover:bg-zinc-700 border border-darkBorder text-zinc-300 p-2 rounded-lg transition disabled:opacity-50"
              title="Reset sweep stats"
            >
              <RotateCcw size={13} />
            </button>
          </div>
        </div>

        {/* Right Side: Log console Terminal (2/3 Grid) */}
        <div className="bg-darkCard border border-darkBorder rounded-xl p-5 space-y-4 lg:col-span-2 flex flex-col h-[400px] lg:h-auto">
          <div className="flex justify-between items-center border-b border-darkBorder pb-3 shrink-0">
            <div className="flex items-center gap-2">
              <Terminal size={16} className="text-emerald-400" />
              <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-200">IMAP Extraction Console Log</h3>
            </div>
            <span className="text-[10px] text-zinc-500 font-mono">sqlite_backlog.db active</span>
          </div>

          {/* Quick Metrics display */}
          <div className="grid grid-cols-3 gap-3 bg-zinc-950 p-3 rounded-lg border border-darkBorder shrink-0">
            <div className="text-center border-r border-zinc-800">
              <span className="text-[9px] text-zinc-500 uppercase tracking-wider block">Processed</span>
              <span className="text-sm font-bold text-zinc-100 font-mono">{processedCount} / {totalEmails}</span>
            </div>
            <div className="text-center border-r border-zinc-800">
              <span className="text-[9px] text-zinc-500 uppercase tracking-wider block">API Cost (Est.)</span>
              <span className="text-sm font-bold text-emerald-400 font-mono">${apiCost.toFixed(2)}</span>
            </div>
            <div className="text-center">
              <span className="text-[9px] text-zinc-500 uppercase tracking-wider block">DB Status</span>
              <span className="text-sm font-bold text-indigo-400 font-mono flex items-center justify-center gap-1">
                <Database size={12} />
                Synced
              </span>
            </div>
          </div>

          {/* Progress bar */}
          <div className="space-y-1.5 shrink-0">
            <div className="flex justify-between text-[10px] text-zinc-400">
              <span>Backlog Extraction Progress</span>
              <span className="font-mono">{progress}%</span>
            </div>
            <div className="w-full bg-zinc-950 rounded-full h-2 border border-darkBorder overflow-hidden">
              <div 
                className="bg-indigo-500 h-full rounded-full transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          {/* Log Window Terminal body */}
          <div className="flex-1 bg-zinc-950 border border-darkBorder rounded-lg p-4 font-mono text-[10px] text-zinc-400 overflow-y-auto space-y-1.5 leading-relaxed">
            {logs.length === 0 ? (
              <div className="flex flex-col justify-center items-center h-full text-zinc-600 space-y-1 text-center py-8">
                <Terminal size={24} />
                <p>Console idle. Trigger historical sweep to see logs.</p>
              </div>
            ) : (
              logs.map((log, i) => (
                <div key={i} className={
                  log.includes('[SYSTEM]') ? 'text-indigo-400' :
                  log.includes('[IMAP]') ? 'text-amber-400/80' :
                  log.includes('[LLM]') ? 'text-zinc-300' : 'text-zinc-400'
                }>
                  {log}
                </div>
              ))
            )}
            <div ref={terminalEndRef} />
          </div>
        </div>
      </div>
    </div>
  );
}
