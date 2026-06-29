import React, { useState } from 'react';
import { Search, Sparkles, Brain, Check, FileText, Clipboard, Send, Play } from 'lucide-react';

export default function ContentStudio({ approvedItems }) {
  const [semanticQuery, setSemanticQuery] = useState('');
  const [searchResults, setSearchResults] = useState(approvedItems);
  const [selectedIds, setSelectedIds] = useState([]);
  const [template, setTemplate] = useState('podcast');
  const [searchFeedback, setSearchFeedback] = useState('Showing all items in library index');
  
  // Output state
  const [loadingSynthesis, setLoadingSynthesis] = useState(false);
  const [generatedOutput, setGeneratedOutput] = useState('');

  const handleSearch = () => {
    if (!semanticQuery.trim()) {
      setSearchResults(approvedItems);
      setSearchFeedback('Showing all items in library index');
      return;
    }

    // Simple semantic mock matcher
    const query = semanticQuery.toLowerCase();
    const matches = approvedItems.filter(item => {
      return item.title.toLowerCase().includes(query) ||
             item.summary.toLowerCase().includes(query) ||
             item.tags.some(t => t.toLowerCase().includes(query)) ||
             item.category.toLowerCase().includes(query);
    });

    setSearchResults(matches);
    setSearchFeedback(`LanceDB query matched ${matches.length} items in 8ms (Cosine similarity > 0.72)`);
  };

  const toggleSelect = (id) => {
    if (selectedIds.includes(id)) {
      setSelectedIds(selectedIds.filter(x => x !== id));
    } else {
      setSelectedIds([...selectedIds, id]);
    }
  };

  const handleSynthesize = () => {
    if (selectedIds.length === 0) return;
    
    setLoadingSynthesis(true);
    setGeneratedOutput('');
    
    setTimeout(() => {
      const selectedArticles = approvedItems.filter(item => selectedIds.includes(item.id));
      
      let synthText = '';
      if (template === 'podcast') {
        synthText = `## 🎙️ Podcast Segment Script Outline\n` +
          `**Topic Segment**: Curation Overview - ${new Date().toLocaleDateString()}\n` +
          `**Intro Hook**: "Hey everyone, today we're diving into some major insights from our curation feed..." \n\n` +
          selectedArticles.map((art, i) => {
            const linkList = art.links.map(l => `[${l.label}](${l.url})`).join(', ');
            return `### Segment ${i + 1}: ${art.title}\n` +
              `* **Key Concept**: ${art.summary}\n` +
              `* **Discussion Points**:\n` +
              art.actionableTips.map(tip => `  - ${tip}`).join('\n') + `\n` +
              `* **Show Notes Hyperlinks**: Resources discussed include: ${linkList}\n`;
          }).join('\n') + 
          `\n**Outro**: "That's a wrap for this segment. Make sure to click the links in the description to explore these tools directly!"`;
      } else {
        synthText = `## 📧 Weekly Newsletter Digest Draft\n` +
          `**Subject**: Curation Insights: Modern Workflows, Neuro Protocols & Venture Multiples\n` +
          `*Here is your weekly recap of the most high-yield insights and frameworks from the Nexus curation engine:* \n\n` +
          selectedArticles.map((art) => {
            const links = art.links.map(l => `<a href="${l.url}" style="color: #6366f1; text-decoration: underline; font-weight: 500;">${l.label}</a>`).join(' | ');
            return `<div style="margin-bottom: 24px; padding-bottom: 16px; border-bottom: 1px solid #27272a;">\n` +
              `  <h3 style="color: #fafafa; font-size: 16px; margin: 0 0 8px;">${art.title}</h3>\n` +
              `  <p style="color: #a1a1aa; font-size: 13px; line-height: 1.5; margin: 0 0 12px;">${art.summary}</p>\n` +
              `  <p style="font-size: 12px; margin: 0;">🔗 References: ${links}</p>\n` +
              `</div>`;
          }).join('\n');
      }
      
      setGeneratedOutput(synthText);
      setLoadingSynthesis(false);
    }, 1500);
  };

  return (
    <div className="grid grid-cols-1 xl:grid-cols-5 gap-6 h-[calc(100vh-140px)] overflow-hidden">
      {/* LEFT COLUMN: Library Explorer and Selector (2/5 Grid) */}
      <div className="xl:col-span-2 border border-darkBorder bg-darkCard rounded-xl flex flex-col h-full overflow-hidden">
        {/* Semantic Search Area */}
        <div className="p-4 border-b border-darkBorder space-y-3">
          <div className="flex justify-between items-center">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-zinc-200">Library Index (Approved)</h3>
            <span className="text-xs bg-zinc-800 px-2 py-0.5 rounded-full text-zinc-400 font-medium">
              {approvedItems.length} items
            </span>
          </div>

          <div className="flex gap-2">
            <div className="relative flex-1">
              <Brain className="absolute left-3 top-2.5 text-indigo-400" size={16} />
              <input 
                type="text" 
                placeholder="Ask Vector DB (e.g. Sleep biohacking)..." 
                value={semanticQuery}
                onChange={(e) => setSemanticQuery(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                className="w-full bg-zinc-950 border border-darkBorder rounded-lg pl-9 pr-4 py-2 text-xs text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-zinc-700 transition"
              />
            </div>
            <button 
              onClick={handleSearch}
              className="bg-indigo-600 hover:bg-indigo-500 text-zinc-50 px-3.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition"
            >
              Search
            </button>
          </div>

          <p className="text-[10px] text-zinc-500 font-mono italic">{searchFeedback}</p>
        </div>

        {/* List Selector */}
        <div className="flex-1 overflow-y-auto divide-y divide-zinc-800/50">
          {searchResults.length === 0 ? (
            <p className="p-6 text-center text-xs text-zinc-500">No search results found in library.</p>
          ) : (
            searchResults.map(item => {
              const isChecked = selectedIds.includes(item.id);
              return (
                <div 
                  key={item.id} 
                  onClick={() => toggleSelect(item.id)}
                  className={`p-4 flex gap-3 items-start transition cursor-pointer ${
                    isChecked ? 'bg-indigo-950/10 border-l-2 border-indigo-400' : 'hover:bg-zinc-900/60'
                  }`}
                >
                  <div className={`w-4 h-4 rounded border flex items-center justify-center shrink-0 mt-0.5 transition ${
                    isChecked ? 'bg-indigo-600 border-indigo-500 text-zinc-50' : 'border-zinc-700 bg-zinc-900'
                  }`}>
                    {isChecked && <Check size={10} />}
                  </div>
                  <div className="space-y-1.5 flex-1 min-w-0">
                    <div className="flex justify-between items-center">
                      <span className="text-[9px] bg-zinc-800 px-2 py-0.5 rounded-full text-zinc-400 font-medium uppercase">
                        {item.category}
                      </span>
                      <span className="text-[9px] text-zinc-500 font-mono">{item.date}</span>
                    </div>
                    <h4 className="text-xs font-bold text-zinc-200 truncate">{item.title}</h4>
                    <p className="text-[11px] text-zinc-400 line-clamp-2 leading-relaxed">{item.summary}</p>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Synthesis Config Footer */}
        <div className="p-4 border-t border-darkBorder bg-zinc-900/40 space-y-3 shrink-0">
          <div className="flex justify-between items-center gap-4">
            <div className="flex-1">
              <label className="text-[10px] text-zinc-400 uppercase tracking-wider block mb-1">Output Format</label>
              <select 
                value={template} 
                onChange={(e) => setTemplate(e.target.value)}
                className="w-full bg-zinc-950 border border-darkBorder text-xs text-zinc-300 rounded-lg p-1.5 focus:outline-none"
              >
                <option value="podcast">🎙️ Podcast script outline</option>
                <option value="newsletter">📧 Newsletter HTML block</option>
              </select>
            </div>
            <div className="shrink-0 text-right">
              <span className="text-xs text-zinc-400 block font-medium">{selectedIds.length} Selected</span>
            </div>
          </div>

          <button 
            disabled={selectedIds.length === 0}
            onClick={handleSynthesize}
            className={`w-full py-2 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition ${
              selectedIds.length > 0 
                ? 'bg-emerald-600 hover:bg-emerald-500 text-zinc-50 shadow-md shadow-emerald-950/20' 
                : 'bg-zinc-800 text-zinc-500 cursor-not-allowed border border-darkBorder'
            }`}
          >
            <Sparkles size={14} />
            Synthesize Selected Insights
          </button>
        </div>
      </div>

      {/* RIGHT COLUMN: Synthesis Result Output (3/5 Grid) */}
      <div className="xl:col-span-3 border border-darkBorder bg-darkCard rounded-xl flex flex-col h-full overflow-hidden">
        {loadingSynthesis ? (
          <div className="flex-1 flex flex-col justify-center items-center space-y-3 text-zinc-500">
            <Brain className="animate-bounce text-indigo-400" size={32} />
            <p className="text-xs animate-pulse">AI Synthesizing and matching vector reference links...</p>
          </div>
        ) : generatedOutput ? (
          <div className="flex flex-col h-full overflow-hidden">
            {/* Header controls */}
            <div className="p-4 border-b border-darkBorder flex justify-between items-center bg-zinc-900/30 shrink-0">
              <span className="text-xs font-semibold text-zinc-300 flex items-center gap-1">
                <FileText size={14} className="text-emerald-400" />
                Synthesized Script Draft
              </span>
              <div className="flex gap-2">
                <button 
                  onClick={() => navigator.clipboard.writeText(generatedOutput)}
                  className="p-1.5 bg-zinc-800 text-zinc-300 rounded hover:text-zinc-100 hover:bg-zinc-700 transition"
                  title="Copy to clipboard"
                >
                  <Clipboard size={14} />
                </button>
                <button 
                  className="p-1.5 bg-indigo-600 text-zinc-100 rounded hover:bg-indigo-500 transition"
                  title="Send to drafts"
                >
                  <Send size={14} />
                </button>
              </div>
            </div>

            {/* Markdown Preview Area */}
            <div className="flex-1 overflow-y-auto p-6 bg-zinc-950/50 font-mono text-xs text-zinc-300 leading-relaxed whitespace-pre-wrap">
              {generatedOutput}
            </div>
          </div>
        ) : (
          <div className="flex-1 flex flex-col justify-center items-center text-zinc-500 space-y-2 text-center p-8">
            <Brain size={36} className="text-zinc-700" />
            <h4 className="text-zinc-400 text-sm font-semibold">Content Synthesis Studio</h4>
            <p className="text-xs text-zinc-500 max-w-[280px]">Select cards from the library and generate AI outlines. Extracted reference links will be attached automatically.</p>
          </div>
        )}
      </div>
    </div>
  );
}
