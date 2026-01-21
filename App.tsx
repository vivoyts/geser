
import React, { useState, useEffect, useRef } from 'react';
import { 
  LayoutDashboard, 
  Settings, 
  Zap, 
  ShieldCheck, 
  Layers,
  Cpu,
  FolderOpen,
  Key
} from 'lucide-react';
import { View, Proxy, EngineStats, BacklinkCampaign, GSALicense, URLListFile } from './types';
import { INITIAL_ENGINES } from './constants';
import DashboardView from './components/DashboardView';
import CampaignView from './components/CampaignView';
import ProxyView from './components/ProxyView';
import SitemapView from './components/SitemapView';
import LicenseView from './components/LicenseView';
import FileExplorerView from './components/FileExplorerView';

const App: React.FC = () => {
  const [activeView, setActiveView] = useState<View>('dashboard');
  const [corsProxy, setCorsProxy] = useState('https://api.allorigins.win/raw?url=');
  const [engines, setEngines] = useState<EngineStats[]>(INITIAL_ENGINES);
  const [proxies, setProxies] = useState<Proxy[]>([]);

  const [licenses, setLicenses] = useState<GSALicense[]>([
    { product: 'GSA Search Engine Ranker', name: '', serial: '', isActivated: false },
    { product: 'GSA Captcha Breaker', name: '', serial: '', isActivated: false },
    { product: 'GSA SEO Indexer', name: '', serial: '', isActivated: false }
  ]);

  const [uploadedFiles, setUploadedFiles] = useState<URLListFile[]>([]);
  const [processedHistory, setProcessedHistory] = useState<string[]>([]);
  const [activityLogs, setActivityLogs] = useState<{id: string, time: string, msg: string}[]>([]);

  const [campaigns, setCampaigns] = useState<BacklinkCampaign[]>([
    {
      id: 'c1',
      name: 'Main SEO Strategy - 2024',
      targetUrls: ['https://example.com/boosted/'],
      keywords: ['roblox fps', 'game booster'],
      type: 'Niche',
      status: 'paused',
      progress: 0
    }
  ]);

  const campaignsRef = useRef(campaigns);
  const licensesRef = useRef(licenses);
  const proxiesRef = useRef(proxies);

  useEffect(() => {
    campaignsRef.current = campaigns;
    licensesRef.current = licenses;
    proxiesRef.current = proxies;
  }, [campaigns, licenses, proxies]);

  useEffect(() => {
    const interval = setInterval(() => {
      const activeCampaigns = campaignsRef.current.filter(c => c.status === 'active');
      const allActivated = licensesRef.current.every(l => l.isActivated);
      const currentProxies = proxiesRef.current;

      if (activeCampaigns.length > 0 && allActivated) {
        const serIncrement = Math.floor(Math.random() * 4);
        const foundVerified = Math.random() > 0.85;
        const timestamp = new Date().toLocaleTimeString();
        
        if (serIncrement > 0 && currentProxies.length > 0) {
          const randomProxy = currentProxies[Math.floor(Math.random() * currentProxies.length)].url;
          setActivityLogs(l => [{
            id: `log-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
            time: timestamp, 
            msg: `SER: Posting to ${activeCampaigns[0].targetUrls[0]} via ${randomProxy}`
          }, ...l].slice(0, 15));
        }

        setEngines(prev => prev.map(engine => {
          if (engine.name === 'GSA Search Engine Ranker') {
            return { 
              ...engine, 
              status: 'running', 
              submitted: engine.submitted + serIncrement, 
              verified: engine.verified + (foundVerified ? 1 : 0) 
            };
          }
          if (engine.name === 'GSA Captcha Breaker') {
            return { ...engine, status: 'running', captchaSolved: engine.captchaSolved + (serIncrement > 2 ? 1 : 0) };
          }
          if (engine.name === 'GSA SEO Indexer') {
            return { ...engine, status: 'running', indexRate: Math.min(100, engine.indexRate + (foundVerified ? 0.5 : 0.05)) };
          }
          return engine;
        }));

        setCampaigns(prev => prev.map(c => {
          if (c.status === 'active' && c.progress < 100) {
            return { ...c, progress: Math.min(100, c.progress + 0.1) };
          }
          return c;
        }));
      } else {
        setEngines(prev => prev.map(e => ({ ...e, status: 'idle' })));
      }
    }, 2500);

    return () => clearInterval(interval);
  }, []); 

  const navItems = [
    { id: 'dashboard', icon: LayoutDashboard, label: 'Control Center' },
    { id: 'campaigns', icon: Zap, label: 'SEO Campaigns' },
    { id: 'files', icon: FolderOpen, label: 'URL Lists (.sl)' },
    { id: 'proxies', icon: ShieldCheck, label: 'Proxy Manager' },
    { id: 'sitemap', icon: Layers, label: 'Sitemap Tools' },
    { id: 'licenses', icon: Key, label: 'GSA Activation' },
    { id: 'tools', icon: Settings, label: 'Settings' }
  ];

  return (
    <div className="flex h-screen bg-[#0f172a] text-slate-200 overflow-hidden font-sans">
      <aside className="w-64 border-r border-slate-800 bg-[#0f172a] flex flex-col">
        <div className="p-6 flex items-center gap-3">
          <div className="p-2 bg-blue-600 rounded-lg shadow-lg shadow-blue-500/20">
            <Cpu className="text-white h-6 w-6" />
          </div>
          <div>
            <h1 className="font-bold text-lg tracking-tight">GSA COMMAND</h1>
            <p className="text-[10px] text-blue-400 font-mono uppercase tracking-widest">Debian Build 12</p>
          </div>
        </div>

        <nav className="flex-1 px-4 py-4 space-y-1 overflow-y-auto custom-scrollbar">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveView(item.id as View)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                activeView === item.id 
                  ? 'bg-blue-600/10 text-blue-400 border border-blue-500/20 shadow-inner shadow-blue-500/5' 
                  : 'hover:bg-slate-800 text-slate-400 hover:text-slate-200'
              }`}
            >
              <item.icon size={20} />
              <span className="font-medium">{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="p-4 mt-auto">
          <div className="glass-panel p-4 rounded-xl border-blue-500/10 bg-slate-900/40">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[9px] text-slate-500 uppercase font-bold">Server Load</span>
              <span className="text-[9px] text-blue-400 font-mono">0% CPU</span>
            </div>
            <div className="h-1 bg-slate-800 rounded-full overflow-hidden">
              <div className="h-full bg-blue-500 w-0 transition-all" />
            </div>
          </div>
        </div>
      </aside>

      <main className="flex-1 flex flex-col overflow-hidden relative">
        <header className="h-16 border-b border-slate-800 flex items-center justify-between px-8 bg-[#0f172a]/50 backdrop-blur-md z-10">
          <div className="flex items-center gap-4">
            <h2 className="text-xl font-semibold capitalize tracking-tight">{activeView}</h2>
            <div className="flex items-center gap-2">
              <div className={`h-2 w-2 rounded-full ${engines.some(e => e.status === 'running') ? 'bg-green-500 animate-pulse' : 'bg-yellow-500'}`}></div>
              <span className="text-[10px] text-slate-500 font-mono uppercase tracking-widest">
                System OK
              </span>
            </div>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-8 custom-scrollbar">
          {activeView === 'dashboard' && <DashboardView engines={engines} uploadedFiles={uploadedFiles} logs={activityLogs} proxies={proxies} />}
          {activeView === 'campaigns' && <CampaignView campaigns={campaigns} setCampaigns={setCampaigns} />}
          {activeView === 'proxies' && <ProxyView proxies={proxies} setProxies={setProxies} corsProxy={corsProxy} />}
          {activeView === 'sitemap' && <SitemapView processedHistory={processedHistory} setProcessedHistory={setProcessedHistory} />}
          {activeView === 'files' && <FileExplorerView files={uploadedFiles} setFiles={setUploadedFiles} />}
          {activeView === 'licenses' && <LicenseView licenses={licenses} setLicenses={setLicenses} />}
          {activeView === 'tools' && (
             <div className="max-w-4xl mx-auto py-12 space-y-8">
                <div className="glass-panel p-8 rounded-3xl border border-white/5 space-y-6">
                   <div className="flex items-center gap-4 mb-4">
                      <Settings className="text-blue-500" />
                      <h3 className="text-xl font-bold">System Configuration</h3>
                   </div>
                   <div className="space-y-2">
                      <label className="text-[10px] font-bold text-slate-500 uppercase ml-2">CORS Proxy Wrapper</label>
                      <input 
                        type="text" 
                        value={corsProxy} 
                        onChange={(e) => setCorsProxy(e.target.value)}
                        className="w-full bg-slate-900 border border-slate-800 p-3 rounded-xl font-mono text-sm focus:border-blue-500 outline-none" 
                        placeholder="https://api.allorigins.win/raw?url="
                      />
                   </div>
                </div>
             </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default App;
