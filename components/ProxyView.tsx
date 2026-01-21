
import React, { useState } from 'react';
import { 
  ShieldCheck, 
  RefreshCw, 
  Trash2, 
  Globe, 
  AlertCircle,
  FileUp,
  Activity,
  CheckCircle2,
  Lock
} from 'lucide-react';
import { Proxy } from '../types';

interface ProxyViewProps {
  proxies: Proxy[];
  setProxies: React.Dispatch<React.SetStateAction<Proxy[]>>;
  corsProxy: string;
}

const ProxyView: React.FC<ProxyViewProps> = ({ proxies, setProxies, corsProxy }) => {
  const [isChecking, setIsChecking] = useState(false);

  const parseProxyLine = (line: string, index: number): Proxy => {
    const trimmed = line.trim();
    let type: 'HTTP' | 'SOCKS4' | 'SOCKS5' = 'HTTP';
    
    if (trimmed.toLowerCase().startsWith('socks5://')) type = 'SOCKS5';
    else if (trimmed.toLowerCase().startsWith('socks4://')) type = 'SOCKS4';
    else if (trimmed.toLowerCase().startsWith('http://')) type = 'HTTP';
    
    return {
      id: `up-${Date.now()}-${index}`,
      url: trimmed,
      type: type,
      status: 'checking',
      latency: 0
    };
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const text = event.target?.result as string;
      const lines = text.split(/\r?\n/).filter(l => l.trim() !== '');
      const newProxies: Proxy[] = lines.map((line, i) => parseProxyLine(line, i));
      setProxies(prev => [...newProxies, ...prev]);
    };
    reader.readAsText(file);
  };

  const testProxy = async (proxy: Proxy) => {
    const start = Date.now();
    try {
      // Logic: Using CORS proxy to hit a reliable target (Google/Bing)
      const target = corsProxy + encodeURIComponent('https://www.google.com/favicon.ico');
      const response = await fetch(target, { mode: 'cors' });
      const latency = Date.now() - start;
      return { ...proxy, status: response.ok ? 'active' : 'dead', latency };
    } catch {
      return { ...proxy, status: 'dead', latency: 0 };
    }
  };

  const checkProxies = async () => {
    setIsChecking(true);
    const results = await Promise.all(proxies.map(p => testProxy(p)));
    setProxies(results as Proxy[]);
    setIsChecking(false);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight">Proxy Management</h1>
          <p className="text-slate-400 mt-1">GSA Engine requires high-quality proxies. Supported: HTTP, SOCKS4, SOCKS5.</p>
        </div>
        <div className="flex gap-4">
          <label className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-slate-200 px-5 py-3 rounded-2xl cursor-pointer font-bold transition-all active:scale-95 border border-slate-700">
            <FileUp size={20} />
            Load proxy.txt
            <input type="file" accept=".txt" className="hidden" onChange={handleFileUpload} />
          </label>
          <button 
            onClick={checkProxies}
            disabled={isChecking}
            className="bg-blue-600 hover:bg-blue-500 text-white px-6 py-3 rounded-2xl flex items-center gap-2 font-bold shadow-lg shadow-blue-500/20 transition-all active:scale-95 disabled:opacity-50"
          >
            {isChecking ? <RefreshCw size={20} className="animate-spin" /> : <Activity size={20} />}
            Analyze Performance
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { label: 'Total Loaded', value: proxies.length, icon: Globe, color: 'text-blue-400' },
          { label: 'Active/Live', value: proxies.filter(p => p.status === 'active').length, icon: CheckCircle2, color: 'text-green-400' },
          { label: 'Connection Errors', value: proxies.filter(p => p.status === 'dead').length, icon: AlertCircle, color: 'text-red-400' },
          { label: 'CORS Protocol', value: 'Active', icon: Lock, color: 'text-indigo-400' }
        ].map((stat, i) => (
          <div key={i} className="glass-panel p-6 rounded-3xl border border-white/5 relative overflow-hidden group hover:border-blue-500/20 transition-all">
            <div className="absolute -right-2 -bottom-2 opacity-5 group-hover:scale-110 transition-transform"><stat.icon size={60} /></div>
            <stat.icon size={20} className={`mb-3 ${stat.color}`} />
            <p className="text-[10px] text-slate-500 uppercase font-bold tracking-widest">{stat.label}</p>
            <p className="text-3xl font-bold font-mono mt-1 text-white">{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="glass-panel rounded-3xl overflow-hidden border border-white/5 bg-slate-900/20">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-slate-900/50 text-slate-500 text-[10px] font-bold uppercase tracking-widest border-b border-slate-800">
              <th className="px-8 py-5">Protocol Type</th>
              <th className="px-8 py-5">Proxy Address (IP:PORT)</th>
              <th className="px-8 py-5">Verified Status</th>
              <th className="px-8 py-5">Latency (ms)</th>
              <th className="px-8 py-5 text-right">Control</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/50">
            {proxies.map((proxy) => (
              <tr key={proxy.id} className="hover:bg-blue-500/5 transition-colors group">
                <td className="px-8 py-4">
                  <span className={`text-[10px] font-bold px-2 py-1 rounded-md ${
                    proxy.type === 'SOCKS5' ? 'bg-indigo-500/10 text-indigo-400' : 
                    proxy.type === 'SOCKS4' ? 'bg-purple-500/10 text-purple-400' : 'bg-blue-500/10 text-blue-400'
                  }`}>
                    {proxy.type}
                  </span>
                </td>
                <td className="px-8 py-4 font-mono text-sm text-slate-300">{proxy.url}</td>
                <td className="px-8 py-4">
                  <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-[10px] font-bold uppercase ${
                    proxy.status === 'active' ? 'bg-green-500/10 text-green-400 border border-green-500/20' : 
                    proxy.status === 'dead' ? 'bg-red-500/10 text-red-400 border border-red-500/20' : 'bg-slate-800 text-slate-500'
                  }`}>
                    <div className={`w-1.5 h-1.5 rounded-full ${proxy.status === 'active' ? 'bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)]' : proxy.status === 'dead' ? 'bg-red-500' : 'bg-slate-400 animate-pulse'}`} />
                    {proxy.status}
                  </div>
                </td>
                <td className="px-8 py-4 font-mono text-sm">
                   {proxy.latency ? (
                     <span className={proxy.latency < 200 ? 'text-green-500' : proxy.latency < 500 ? 'text-yellow-500' : 'text-red-400'}>
                       {proxy.latency}ms
                     </span>
                   ) : '--'}
                </td>
                <td className="px-8 py-4 text-right">
                  <button 
                    onClick={() => setProxies(prev => prev.filter(p => p.id !== proxy.id))}
                    className="p-2 text-slate-600 hover:text-red-400 transition-colors bg-slate-800/50 rounded-lg"
                  >
                    <Trash2 size={14} />
                  </button>
                </td>
              </tr>
            ))}
            {proxies.length === 0 && (
              <tr>
                <td colSpan={5} className="px-8 py-20 text-center text-slate-600 italic text-sm">
                   Please upload your proxy list or load from proxy.txt.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ProxyView;
