import React, { useState, useEffect } from 'react';
import { Search, Sparkles, AlertCircle, CheckCircle, Trash, RefreshCw, Plus, ExternalLink, Video, MessageSquare, Globe } from 'lucide-react';
import { mockMediaEnrichment } from '../data/mockData';

export default function CurationDesk({ pendingItems, approveItem, rejectItem }) {
  const [selectedItem, setSelectedItem] = useState(null);
  const [activeTab, setActiveTab] = useState('card'); // 'card' or 'original'
  const [filterCategory, setFilterCategory] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  
  // Edited values state
  const [editTitle, setEditTitle] = useState('');
  const [editSummary, setEditSummary] = useState('');
  const [editTips, setEditTips] = useState([]);
  const [editLinks, setEditLinks] = useState([]);
  const [newTipText, setNewTipText] = useState('');
  const [newLinkLabel, setNewLinkLabel] = useState('');
  const [newLinkUrl, setNewLinkUrl] = useState('');

  // Mock enrichment states
  const [enrichmentData, setEnrichmentData] = useState(null);
  const [loadingEnrichment, setLoadingEnrichment] = useState(false);

  // Initialize selected item
  useEffect(() => {
    if (pendingItems.length > 0 && !selectedItem) {
      handleSelectItem(pendingItems[0]);
    }
  }, [pendingItems]);

  const handleSelectItem = (item) => {
    setSelectedItem(item);
    setActiveTab('card');
    if (item) {
      setEditTitle(item.extractedCard.title);
      setEditSummary(item.extractedCard.summary);
      setEditTips([...item.extractedCard.actionableTips]);
      setEditLinks([...item.extractedCard.links]);
      
      // Load mock enrichment data
      setLoadingEnrichment(true);
      setEnrichmentData(null);
      setTimeout(() => {
        const found = mockMediaEnrichment[item.extractedCard.title];
        setEnrichmentData(found || null);
        setLoadingEnrichment(false);
      }, 1000);
    }
  };

  // Filter logic
  const filteredItems = pendingItems.filter(item => {
    const matchesCategory = filterCategory === 'All' || item.category === filterCategory;
    const matchesSearch = item.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          item.sender.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleAddTip = () => {
    if (newTipText.trim()) {
      setEditTips([...editTips, newTipText.trim()]);
      setNewTipText('');
    }
  };

  const handleRemoveTip = (index) => {
    setEditTips(editTips.filter((_, i) => i !== index));
  };

  const handleAddLink = () => {
    if (newLinkLabel.trim() && newLinkUrl.trim()) {
      setEditLinks([...editLinks, { label: newLinkLabel.trim(), url: newLinkUrl.trim() }]);
      setNewLinkLabel('');
      setNewLinkUrl('');
    }
  };

  const handleRemoveLink = (index) => {
    setEditLinks(editLinks.filter((_, i) => i !== index));
  };

  const handleApprove = () => {
    if (!selectedItem) return;
    
    const approvedPayload = {
      ...selectedItem,
      title: editTitle,
      summary: editSummary,
      actionableTips: editTips,
      links: editLinks
    };
    
    approveItem(approvedPayload);
    
    // Select next item in queue
    const index = pendingItems.findIndex(i => i.id === selectedItem.id);
    const nextItem = pendingItems[index + 1] || pendingItems[index - 1] || null;
    handleSelectItem(nextItem);
  };

  const handleReject = () => {
    if (!selectedItem) return;
    rejectItem(selectedItem.id);
    
    const index = pendingItems.findIndex(i => i.id === selectedItem.id);
    const nextItem = pendingItems[index + 1] || pendingItems[index - 1] || null;
    handleSelectItem(nextItem);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 h-[calc(100vh-140px)]">
      {/* LEFT COLUMN: Queue List (2/5 Grid) */}
      <div className="lg:col-span-2 border border-darkBorder bg-darkCard rounded-xl flex flex-col h-full overflow-hidden">
        {/* Header Search & Filter */}
        <div className="p-4 border-b border-darkBorder space-y-3">
          <div className="flex justify-between items-center">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-zinc-200">Inbox Queue</h3>
            <span className="text-xs bg-zinc-800 px-2 py-0.5 rounded-full text-zinc-400 font-medium">
              {pendingItems.length} Pending
            </span>
          </div>
          
          <div className="relative">
            <Search className="absolute left-3 top-2.5 text-zinc-500" size={16} />
            <input 
              type="text" 
              placeholder="Search by subject/sender..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-zinc-900 border border-darkBorder rounded-lg pl-9 pr-4 py-2 text-xs text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-zinc-600 transition"
            />
          </div>

          {/* Categories Tab selectors */}
          <div className="flex gap-1 bg-zinc-950 p-1 rounded-lg border border-darkBorder">
            {['All', 'AI', 'Health', 'Finance'].map((cat) => (
              <button
                key={cat}
                onClick={() => setFilterCategory(cat)}
                className={`flex-1 text-center py-1.5 rounded-md text-xs font-medium transition ${
                  filterCategory === cat ? 'bg-zinc-800 text-zinc-100' : 'text-zinc-500 hover:text-zinc-300'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Scrollable list */}
        <div className="flex-1 overflow-y-auto divide-y divide-zinc-800/50">
          {filteredItems.length === 0 ? (
            <div className="p-8 text-center text-zinc-500 flex flex-col items-center justify-center h-48 space-y-2">
              <AlertCircle size={24} />
              <p className="text-xs">No pending newsletters found matching criteria.</p>
            </div>
          ) : (
            filteredItems.map((item) => (
              <div
                key={item.id}
                onClick={() => handleSelectItem(item)}
                className={`p-4 cursor-pointer transition flex flex-col gap-1.5 ${
                  selectedItem?.id === item.id ? 'bg-zinc-800/40 border-l-2 border-indigo-500' : 'hover:bg-zinc-900/60'
                }`}
              >
                <div className="flex justify-between items-center w-full">
                  <span className="text-[10px] text-zinc-500 font-mono truncate max-w-[140px]">
                    {item.sender.replace(/<.*>/, '')}
                  </span>
                  <span className={`text-[9px] px-2 py-0.5 rounded-full font-semibold uppercase ${
                    item.category === 'AI' ? 'bg-blue-900/40 text-blue-300' :
                    item.category === 'Health' ? 'bg-emerald-900/40 text-emerald-300' :
                    'bg-purple-900/40 text-purple-300'
                  }`}>
                    {item.category}
                  </span>
                </div>
                <h4 className="text-xs font-semibold text-zinc-200 line-clamp-1">{item.subject}</h4>
                <div className="flex justify-between items-center text-[10px] text-zinc-500">
                  <span>{item.date}</span>
                  <span className="flex items-center gap-1 text-[10px] text-zinc-400">
                    <Sparkles size={10} className="text-indigo-400" />
                    AI Summary ready
                  </span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* RIGHT COLUMN: Detail Pane & Editor (3/5 Grid) */}
      <div className="lg:col-span-3 border border-darkBorder bg-darkCard rounded-xl flex flex-col h-full overflow-hidden">
        {selectedItem ? (
          <div className="flex flex-col h-full overflow-hidden">
            {/* Active Header */}
            <div className="p-4 border-b border-darkBorder flex justify-between items-center bg-zinc-900/40 shrink-0">
              <div>
                <h3 className="text-sm font-bold text-zinc-200 line-clamp-1">{selectedItem.subject}</h3>
                <p className="text-[11px] text-zinc-400 mt-1">From: <span className="font-mono">{selectedItem.sender}</span></p>
              </div>

              {/* Edit / View HTML toggle tabs */}
              <div className="flex bg-zinc-950 p-0.5 border border-darkBorder rounded-lg shrink-0">
                <button
                  onClick={() => setActiveTab('card')}
                  className={`px-3 py-1 text-xs font-medium rounded-md transition ${
                    activeTab === 'card' ? 'bg-zinc-800 text-zinc-100' : 'text-zinc-500 hover:text-zinc-300'
                  }`}
                >
                  Insight Card
                </button>
                <button
                  onClick={() => setActiveTab('original')}
                  className={`px-3 py-1 text-xs font-medium rounded-md transition ${
                    activeTab === 'original' ? 'bg-zinc-800 text-zinc-100' : 'text-zinc-500 hover:text-zinc-300'
                  }`}
                >
                  Original email
                </button>
              </div>
            </div>

            {/* Scrollable details wrapper */}
            <div className="flex-1 overflow-y-auto p-5 space-y-6">
              {activeTab === 'card' ? (
                <div className="space-y-6">
                  {/* Title editor */}
                  <div className="space-y-2">
                    <label className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">Curation Card Title</label>
                    <input 
                      type="text"
                      value={editTitle}
                      onChange={(e) => setEditTitle(e.target.value)}
                      className="w-full bg-zinc-950 border border-darkBorder rounded-lg px-4 py-2.5 text-xs text-zinc-100 focus:outline-none focus:border-zinc-700 transition"
                    />
                  </div>

                  {/* Summary editor */}
                  <div className="space-y-2">
                    <label className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">AI Summary</label>
                    <textarea 
                      rows={3}
                      value={editSummary}
                      onChange={(e) => setEditSummary(e.target.value)}
                      className="w-full bg-zinc-950 border border-darkBorder rounded-lg px-4 py-2.5 text-xs text-zinc-100 focus:outline-none focus:border-zinc-700 transition resize-none"
                    />
                  </div>

                  {/* Actionable points list */}
                  <div className="space-y-3">
                    <label className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">Actionable Takeaways</label>
                    <div className="space-y-2">
                      {editTips.map((tip, index) => (
                        <div key={index} className="flex gap-2 items-center bg-zinc-950 border border-darkBorder/40 rounded-lg p-2 group">
                          <span className="text-zinc-600 font-mono text-[10px] w-4 text-right shrink-0">{index + 1}.</span>
                          <input 
                            type="text"
                            value={tip}
                            onChange={(e) => {
                              const copy = [...editTips];
                              copy[index] = e.target.value;
                              setEditTips(copy);
                            }}
                            className="flex-1 bg-transparent text-xs text-zinc-300 focus:outline-none"
                          />
                          <button 
                            onClick={() => handleRemoveTip(index)}
                            className="text-zinc-500 hover:text-red-400 opacity-0 group-hover:opacity-100 transition shrink-0"
                          >
                            <Trash size={14} />
                          </button>
                        </div>
                      ))}
                    </div>

                    {/* Add Tip panel */}
                    <div className="flex gap-2">
                      <input 
                        type="text"
                        placeholder="Add new custom bullet point..."
                        value={newTipText}
                        onChange={(e) => setNewTipText(e.target.value)}
                        className="flex-1 bg-zinc-950 border border-darkBorder rounded-lg px-3 py-1.5 text-xs focus:outline-none"
                      />
                      <button 
                        onClick={handleAddTip}
                        className="bg-zinc-800 text-zinc-100 border border-darkBorder px-3 rounded-lg flex items-center justify-center hover:bg-zinc-700 transition"
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                  </div>

                  {/* Links Manager */}
                  <div className="space-y-3">
                    <label className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">Clickable Source Hyperlinks</label>
                    <div className="flex flex-wrap gap-2">
                      {editLinks.map((link, index) => (
                        <div key={index} className="flex items-center gap-1.5 bg-indigo-950/30 border border-indigo-900/50 rounded-full px-3 py-1 text-xs text-indigo-300">
                          <span className="font-medium">{link.label}</span>
                          <a href={link.url} target="_blank" rel="noreferrer" className="text-indigo-400 hover:text-indigo-200">
                            <ExternalLink size={11} />
                          </a>
                          <button 
                            onClick={() => handleRemoveLink(index)}
                            className="text-indigo-500 hover:text-red-400 ml-1 font-bold font-mono"
                          >
                            ×
                          </button>
                        </div>
                      ))}
                    </div>

                    {/* Add Link controls */}
                    <div className="flex gap-2 border border-darkBorder/40 p-3 rounded-xl bg-zinc-950/20">
                      <input 
                        type="text"
                        placeholder="Link Label (e.g. GitHub Library)"
                        value={newLinkLabel}
                        onChange={(e) => setNewLinkLabel(e.target.value)}
                        className="w-1/3 bg-zinc-950 border border-darkBorder rounded-lg px-3 py-1.5 text-xs focus:outline-none"
                      />
                      <input 
                        type="text"
                        placeholder="https://example.com/source"
                        value={newLinkUrl}
                        onChange={(e) => setNewLinkUrl(e.target.value)}
                        className="flex-1 bg-zinc-950 border border-darkBorder rounded-lg px-3 py-1.5 text-xs focus:outline-none"
                      />
                      <button 
                        onClick={handleAddLink}
                        className="bg-indigo-900 text-indigo-100 px-3 rounded-lg text-xs font-semibold hover:bg-indigo-800 transition"
                      >
                        Add Link
                      </button>
                    </div>
                  </div>

                  {/* Media Enrichment Dashboard view */}
                  <div className="border border-darkBorder/60 bg-zinc-900/30 p-5 rounded-xl space-y-4">
                    <div className="flex items-center justify-between border-b border-darkBorder pb-2">
                      <div className="flex items-center gap-2">
                        <Globe size={15} className="text-teal-400 animate-pulse" />
                        <h4 className="text-xs font-bold text-zinc-300 uppercase tracking-wider">Competitor & Media Enrichment Engine</h4>
                      </div>
                      <span className="text-[9px] bg-teal-900/40 text-teal-300 px-2 py-0.5 rounded-full font-bold">
                        Auto-Fetched context
                      </span>
                    </div>

                    {loadingEnrichment ? (
                      <div className="space-y-3 py-3">
                        <div className="h-4 bg-zinc-800 rounded animate-pulse w-3/4" />
                        <div className="h-3 bg-zinc-800 rounded animate-pulse w-1/2" />
                      </div>
                    ) : enrichmentData ? (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {/* Related Videos */}
                        <div className="space-y-2">
                          <h5 className="text-[11px] font-semibold text-zinc-400 flex items-center gap-1">
                            <Video size={12} className="text-red-500" />
                            Related YouTube Content
                          </h5>
                          <div className="space-y-2">
                            {enrichmentData.videos?.map((vid, i) => (
                              <a key={i} href={vid.url} target="_blank" rel="noreferrer" className="block p-2 rounded-lg bg-zinc-950 border border-darkBorder/40 hover:border-zinc-700 transition">
                                <p className="text-[11px] text-zinc-200 font-medium line-clamp-1">{vid.title}</p>
                                <span className="text-[9px] text-zinc-500 mt-1 block">{vid.channel}</span>
                              </a>
                            ))}
                          </div>
                        </div>
                        {/* Related news */}
                        <div className="space-y-2">
                          <h5 className="text-[11px] font-semibold text-zinc-400 flex items-center gap-1">
                            <MessageSquare size={12} className="text-blue-400" />
                            Trending Topics & Articles
                          </h5>
                          <div className="space-y-2">
                            {enrichmentData.news?.map((news, i) => (
                              <a key={i} href={news.url} target="_blank" rel="noreferrer" className="block p-2 rounded-lg bg-zinc-950 border border-darkBorder/40 hover:border-zinc-700 transition">
                                <p className="text-[11px] text-zinc-200 font-medium line-clamp-1">{news.title}</p>
                                <span className="text-[9px] text-zinc-500 mt-1 block">Source: {news.source}</span>
                              </a>
                            ))}
                          </div>
                        </div>
                      </div>
                    ) : (
                      <p className="text-[10px] text-zinc-500 py-2">No enrichment data found for this card title.</p>
                    )}
                  </div>
                </div>
              ) : (
                /* Raw email viewer panel */
                <div 
                  className="bg-zinc-950 p-5 border border-darkBorder rounded-xl overflow-x-auto text-zinc-300 text-xs"
                  dangerouslySetInnerHTML={{ __html: selectedItem.rawContent }}
                />
              )}
            </div>

            {/* Bottom Actions footer */}
            <div className="p-4 border-t border-darkBorder flex justify-end gap-3 bg-zinc-900/20 shrink-0">
              <button 
                onClick={handleReject}
                className="px-4 py-2 border border-red-900 text-red-400 text-xs font-semibold rounded-lg hover:bg-red-950/20 transition duration-200"
              >
                Reject / Archive
              </button>
              <button 
                onClick={handleApprove}
                className="px-5 py-2 bg-emerald-600 text-zinc-50 text-xs font-semibold rounded-lg hover:bg-emerald-500 transition duration-200 shadow-md shadow-emerald-950/50"
              >
                Approve & Sync
              </button>
            </div>
          </div>
        ) : (
          <div className="flex-1 flex flex-col justify-center items-center text-zinc-500 space-y-2 p-8 text-center">
            <Sparkles size={36} className="text-zinc-600" />
            <h4 className="text-zinc-400 text-sm font-semibold">Curation Workspace Empty</h4>
            <p className="text-xs text-zinc-500 max-w-[280px]">All newsletters have been cleared. Select a processed email to review.</p>
          </div>
        )}
      </div>
    </div>
  );
}
