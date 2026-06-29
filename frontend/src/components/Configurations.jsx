import React, { useState } from 'react';
import { ToggleLeft, ToggleRight, Save, Eye, Check, AlertTriangle } from 'lucide-react';
import { mockConfigurations } from '../data/mockData';

export default function Configurations({ configList, updateConfig }) {
  const [configs, setConfigs] = useState(configList || mockConfigurations);
  const [savingIdx, setSavingIdx] = useState(null);

  const handleToggle = (idx) => {
    const copy = [...configs];
    copy[idx].active = !copy[idx].active;
    setConfigs(copy);
    updateConfig && updateConfig(copy);
  };

  const handlePromptChange = (idx, value) => {
    const copy = [...configs];
    copy[idx].prompt = value;
    setConfigs(copy);
  };

  const handleLabelChange = (idx, value) => {
    const copy = [...configs];
    copy[idx].gmailLabel = value;
    setConfigs(copy);
  };

  const handleSave = (idx) => {
    setSavingIdx(idx);
    setTimeout(() => {
      setSavingIdx(null);
      updateConfig && updateConfig(configs);
    }, 800);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-semibold tracking-tight text-zinc-50">Pipeline Configurations</h1>
        <p className="text-zinc-400 text-sm mt-1">Configure Gmail label triggers and specialized LLM prompt extraction criteria for each topic cluster.</p>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {configs.map((config, idx) => (
          <div key={idx} className="bg-darkCard border border-darkBorder rounded-xl p-6 space-y-4">
            {/* Top row header info */}
            <div className="flex justify-between items-center border-b border-darkBorder pb-4">
              <div className="flex items-center gap-3">
                <span className={`text-xs px-2.5 py-1 rounded-full font-bold uppercase ${
                  config.category === 'AI' ? 'bg-blue-900/40 text-blue-300' :
                  config.category === 'Health' ? 'bg-emerald-900/40 text-emerald-300' :
                  'bg-purple-900/40 text-purple-300'
                }`}>
                  {config.category} Cluster
                </span>
                <span className="text-xs text-zinc-500 font-mono">ID: {config.category.toLowerCase()}_node</span>
              </div>

              {/* Toggle switch */}
              <div className="flex items-center gap-3">
                <span className="text-xs text-zinc-400">Ingestion Active:</span>
                <button 
                  onClick={() => handleToggle(idx)}
                  className={`transition focus:outline-none ${config.active ? 'text-indigo-400' : 'text-zinc-600'}`}
                >
                  {config.active ? <ToggleRight size={32} /> : <ToggleLeft size={32} />}
                </button>
              </div>
            </div>

            {/* Input parameters */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Trigger details */}
              <div className="md:col-span-1 space-y-4">
                <div className="space-y-2">
                  <label className="text-[10px] font-semibold text-zinc-400 uppercase tracking-wider block">Gmail Label Trigger</label>
                  <input 
                    type="text" 
                    value={config.gmailLabel}
                    onChange={(e) => handleLabelChange(idx, e.target.value)}
                    className="w-full bg-zinc-950 border border-darkBorder rounded-lg px-3 py-2 text-xs text-zinc-100 focus:outline-none focus:border-zinc-700 transition"
                  />
                  <span className="text-[10px] text-zinc-500 block">System webhooks check this label trigger.</span>
                </div>

                <div className="bg-zinc-950/40 border border-darkBorder/40 p-3 rounded-lg flex items-start gap-2.5">
                  <AlertTriangle size={15} className="text-amber-500 shrink-0 mt-0.5" />
                  <p className="text-[10px] text-zinc-500 leading-normal">
                    Changing prompts affects all future daily parses. Backlog sweeping relies on these rules historically.
                  </p>
                </div>
              </div>

              {/* Prompt Area */}
              <div className="md:col-span-2 space-y-2">
                <div className="flex justify-between items-center">
                  <label className="text-[10px] font-semibold text-zinc-400 uppercase tracking-wider block">Extraction Prompt Guidelines</label>
                  <span className="text-[10px] text-zinc-500 font-mono">{config.prompt.length} chars</span>
                </div>
                <textarea 
                  rows={4}
                  value={config.prompt}
                  onChange={(e) => handlePromptChange(idx, e.target.value)}
                  className="w-full bg-zinc-950 border border-darkBorder rounded-lg px-4 py-3 text-xs text-zinc-300 focus:outline-none focus:border-zinc-700 transition resize-none leading-relaxed"
                />
              </div>
            </div>

            {/* Action Row */}
            <div className="flex justify-end pt-2">
              <button 
                onClick={() => handleSave(idx)}
                className="bg-indigo-600 hover:bg-indigo-500 text-zinc-50 px-4 py-2 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition shadow shadow-indigo-950"
              >
                {savingIdx === idx ? (
                  <>
                    <span className="animate-spin border-2 border-zinc-200 border-t-transparent w-3 h-3 rounded-full shrink-0" />
                    Updating config...
                  </>
                ) : (
                  <>
                    <Save size={13} />
                    Save Changes
                  </>
                )}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
