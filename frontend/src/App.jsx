import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  Inbox, 
  Brain, 
  Settings2, 
  History, 
  Sparkles,
  CheckCircle,
  XCircle,
  Menu,
  ChevronRight
} from 'lucide-react';

// Components
import Dashboard from './components/Dashboard';
import CurationDesk from './components/CurationDesk';
import ContentStudio from './components/ContentStudio';
import Configurations from './components/Configurations';
import HistoricalMiner from './components/HistoricalMiner';

// Mock Data
import { 
  mockPendingNewsletters, 
  mockApprovedLibrary, 
  mockConfigurations 
} from './data/mockData';

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [pendingItems, setPendingItems] = useState(mockPendingNewsletters);
  const [approvedItems, setApprovedItems] = useState(mockApprovedLibrary);
  const [configs, setConfigs] = useState(mockConfigurations);

  // Toast Notification state
  const [toast, setToast] = useState(null);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => {
      setToast(null);
    }, 3000);
  };

  const handleApproveItem = (approvedPayload) => {
    // Add to approved items
    setApprovedItems([approvedPayload, ...approvedItems]);
    
    // Remove from pending
    setPendingItems(pendingItems.filter(item => item.id !== approvedPayload.id));
    
    showToast(`Approved & Synced: "${approvedPayload.title}"`, 'success');
  };

  const handleRejectItem = (id) => {
    const item = pendingItems.find(i => i.id === id);
    setPendingItems(pendingItems.filter(i => i.id !== id));
    showToast(`Rejected & Archived: "${item?.extractedCard.title || id}"`, 'error');
  };

  const handleUpdateConfig = (newConfigs) => {
    setConfigs(newConfigs);
    showToast('System configuration triggers updated successfully!', 'success');
  };

  return (
    <div className="flex h-screen bg-darkBg text-darkText font-sans overflow-hidden">
      
      {/* SIDEBAR NAVIGATION PANEL */}
      <aside className="w-64 border-r border-darkBorder bg-darkCard flex flex-col justify-between shrink-0 h-full">
        <div className="flex flex-col flex-1">
          {/* Logo Brand */}
          <div className="h-16 flex items-center px-6 gap-2.5 border-b border-darkBorder shrink-0 bg-zinc-950/20">
            <div className="p-1.5 bg-indigo-600 rounded-lg text-zinc-50 shadow-md shadow-indigo-950/50">
              <Sparkles size={16} />
            </div>
            <div>
              <span className="font-bold text-zinc-100 tracking-tight text-sm">Nexus Curation</span>
              <span className="text-[10px] text-zinc-500 font-mono block">v1.0.0 Alpha</span>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="p-4 space-y-1.5 flex-1">
            {[
              { id: 'dashboard', label: 'Overview', icon: LayoutDashboard, badge: null },
              { id: 'curation', label: 'Curation Desk', icon: Inbox, badge: pendingItems.length },
              { id: 'studio', label: 'Content Studio', icon: Brain, badge: null },
              { id: 'configs', label: 'Configurations', icon: Settings2, badge: null },
              { id: 'miner', label: 'Historical Miner', icon: History, badge: null },
            ].map((link) => (
              <button
                key={link.id}
                onClick={() => setActiveTab(link.id)}
                className={`w-full flex items-center justify-between px-4 py-2.5 rounded-lg text-xs font-semibold tracking-wide transition duration-200 ${
                  activeTab === link.id 
                    ? 'bg-zinc-800 text-zinc-50 border border-zinc-700' 
                    : 'text-zinc-400 hover:bg-zinc-900/60 hover:text-zinc-200'
                }`}
              >
                <div className="flex items-center gap-3">
                  <link.icon size={16} className={activeTab === link.id ? 'text-indigo-400' : 'text-zinc-500'} />
                  <span>{link.label}</span>
                </div>
                {link.badge !== null && link.badge > 0 && (
                  <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-bold ${
                    activeTab === link.id ? 'bg-indigo-600 text-zinc-100' : 'bg-zinc-800 text-zinc-400'
                  }`}>
                    {link.badge}
                  </span>
                )}
              </button>
            ))}
          </nav>
        </div>

        {/* User Account panel */}
        <div className="p-4 border-t border-darkBorder bg-zinc-950/20 flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-zinc-800 flex items-center justify-center font-bold text-xs text-zinc-200 shrink-0 uppercase border border-darkBorder">
            US
          </div>
          <div className="min-w-0">
            <span className="text-xs font-bold text-zinc-200 block truncate">User Workspace</span>
            <span className="text-[10px] text-zinc-500 block truncate">curator@nexus.ai</span>
          </div>
        </div>
      </aside>

      {/* MAIN CONTENT CANVAS */}
      <main className="flex-1 flex flex-col h-full overflow-hidden bg-darkBg relative">
        <div className="flex-1 overflow-y-auto p-6">
          {activeTab === 'dashboard' && (
            <Dashboard 
              pendingCount={pendingItems.length} 
              approvedCount={approvedItems.length} 
            />
          )}
          {activeTab === 'curation' && (
            <CurationDesk 
              pendingItems={pendingItems} 
              approveItem={handleApproveItem} 
              rejectItem={handleRejectItem} 
            />
          )}
          {activeTab === 'studio' && (
            <ContentStudio 
              approvedItems={approvedItems} 
            />
          )}
          {activeTab === 'configs' && (
            <Configurations 
              configList={configs} 
              updateConfig={handleUpdateConfig} 
            />
          )}
          {activeTab === 'miner' && (
            <HistoricalMiner />
          )}
        </div>

        {/* Dynamic Toast Alert banner */}
        {toast && (
          <div className={`absolute bottom-6 right-6 border p-4 rounded-xl shadow-xl flex items-start gap-3 transition-all duration-300 max-w-sm z-50 animate-in slide-in-from-bottom-2 ${
            toast.type === 'success' 
              ? 'bg-zinc-900 border-emerald-900 text-emerald-400 shadow-emerald-950/20' 
              : 'bg-zinc-900 border-red-950 text-red-400 shadow-red-950/20'
          }`}>
            {toast.type === 'success' ? (
              <CheckCircle size={18} className="shrink-0 mt-0.5" />
            ) : (
              <XCircle size={18} className="shrink-0 mt-0.5" />
            )}
            <div>
              <p className="text-xs font-semibold text-zinc-100">{toast.message}</p>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
