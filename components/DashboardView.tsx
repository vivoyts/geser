
import React from 'react';
import { 
  ShieldCheck,
  Search,
  BarChart3,
  Terminal,
  ArrowRight,
  Cpu,
  Globe,
  CheckCircle2,
  AlertCircle,
  Lock
} from 'lucide-react';
import { EngineStats, URLListFile, Proxy } from '../types';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';

const chartData = [
  { name: '00:00', links: 0 },
  { name: '04:00', links: 0 },
  { name: '08:00', links: 0 },
  { name: '12:00', links: 0 },
  { name: '16:00', links: 0 },
  { name: '20:00', links: 0 },
  { name: '23:59', links: 0 },
];

interface DashboardViewProps {
  engines: EngineStats[];
  uploadedFiles: URLListFile[];
  logs: {id: string, time: string, msg: string}[];
  proxies: Proxy[];
}

const DashboardView: React.FC<DashboardViewProps> = ({ engines, uploadedFiles, logs, proxies }) => {
  const totalIdentified = uploadedFiles.filter(f => f.type === 'Identified').reduce((acc, f) => acc + f.count, 0);
  const totalVerified = uploadedFiles.filter(f => f.type === 'Verified').reduce((acc, f) => acc + f.count, 0);

  const rankerEngine = engines.find(e => e.name.includes('Ranker')) || engines[0];
  const dynamicData = chartData.map((d, i) => ({
    ...d,
    links: rankerEngine && rankerEngine.submitted > 0 ? Math.floor((rankerEngine.submitted / 7) * (i + 1)) : 0
  }));

  const stats = [
    { label: 'Total Loaded', value: proxies.length, icon: Globe, color: 'text-blue-400' },
    { label: 'Active/Live', value: proxies.filter(p => p.status === 'active').length, icon: CheckCircle2, color: 'text-green-400' },
    { label: 'Connection Errors', value: proxies.filter(p => p.status === 'dead').length, icon: AlertCircle, color: 'text-red-400' },
    { label: 'CORS Protocol', value: 'Ready', icon: Lock, color: 'text-indigo-400' }
  ];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {engines.map((engine) => (
          <div key={engine.name} className="glass-panel rounded-3xl p-6 border-l-4 border-l-blue-500 relative group overflow-hidden transition-all">
            <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
               <Cpu size={80} />
            </div>
            <div className="flex justify-between items-start mb-4 relative z-10">
              <div>
                <h3 className="text-slate-400 text-[10px] font-bold uppercase tracking-widest">{engine.name}</h3>
                <div className="flex items-center gap-2 mt-1">
                  <div className={`h-2 w-2 rounded-full ${engine.status === 'running' ? 'bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)]' : 'bg-red-500'}`}></div>
                  <span className="text-[10px] font-mono capitalize text-slate-500">{engine.status === 'running' ? 'Active Workflow' : 'Stopped'}</span>
                </div>
              </div>
              <ShieldCheck className="text-blue-500/50" size={18} />
            </div>
            <div className="grid grid-cols-2 gap-4 mt-6 relative z-10">
              <div>
                <p className="text-2xl font-bold font-mono text-white leading-none">
                  {engine.name.includes('Ranker') ? engine.verified.toLocaleString() : engine.name.includes('Captcha') ? engine.captchaSolved.toLocaleString() : Math.floor(engine.indexRate) + '%'}
                </p>
                <p className="text-[9px] text-slate-500 uppercase font-bold tracking-tighter mt-1">
                  {engine.name.includes('Ranker') ? 'Verified links' : engine.name.includes('Captcha') ? 'Captchas Decoded' : 'Index Rate'}
                </p>
              </div>
              <div className="text-right">
                <p className="text-2xl font-bold font-mono text-blue-400 leading-none">
                  {engine.name.includes('Ranker') ? engine.submitted.toLocaleString() : '--'}
                </p>
                <p className="text-[9px] text-slate-500 uppercase font-bold tracking-tighter mt-1">
                  {engine.name.includes('Ranker') ? 'Submissions' : 'Integrated'}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <div className="lg:col-span-1 space-y-4">
          {stats.map((stat) => (
            <div key={stat.label} className="glass-panel p-4 rounded-2xl border border-white/5 flex items-center gap-4 group">
               <div className={`p-2 rounded-lg bg-slate-800 ${stat.color}`}><stat.icon size={18} /></div>
               <div>
                  <p className="text-[9px] text-slate-500 uppercase font-bold tracking-widest">{stat.label}</p>
                  <p className="text-lg font-bold font-mono text-white">{stat.value}</p>
               </div>
            </div>
          ))}
          
          <div className="glass-panel p-5 rounded-2xl border border-white/5 bg-slate-900/50 h-[180px] flex flex-col">
            <div className="flex items-center gap-2 mb-3">
              <Terminal size={14} className="text-blue-400" />
              <h3 className="font-bold text-[10px] uppercase tracking-widest">Master Console</h3>
            </div>
            <div className="flex-1 overflow-y-auto custom-scrollbar pr-1 space-y-1.5">
              {logs.map((log) => (
                <div key={log.id} className="text-[9px] font-mono border-l-2 border-blue-500/30 pl-2 py-0.5">
                   <span className="text-blue-500">[{log.time}]</span> {log.msg}
                </div>
              ))}
              {logs.length === 0 && <p className="text-[9px] text-slate-700 italic">Listening...</p>}
            </div>
          </div>
        </div>

        <div className="lg:col-span-3 glass-panel rounded-3xl p-8 border border-white/5">
          <div className="flex justify-between items-center mb-8">
            <div className="flex items-center gap-3">
                <div className="p-2 bg-blue-500/20 rounded-lg"><BarChart3 size={20} className="text-blue-400" /></div>
                <div>
                   <h3 className="text-lg font-bold text-white">LPM (Links Per Minute)</h3>
                   <p className="text-xs text-slate-500">Submission throughput real-time</p>
                </div>
            </div>
            <div className="text-right">
               <p className="text-xs text-slate-500 font-bold uppercase">Success Rate</p>
               <p className="text-sm font-mono text-green-400">0%</p>
            </div>
          </div>
          <div className="h-[280px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={dynamicData}>
                <defs>
                  <linearGradient id="colorLinks" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                <XAxis dataKey="name" stroke="#64748b" fontSize={10} tickLine={false} axisLine={false} />
                <YAxis stroke="#64748b" fontSize={10} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', border: 'none', borderRadius: '12px', fontSize: '10px' }} />
                <Area type="monotone" dataKey="links" stroke="#3b82f6" fillOpacity={1} fill="url(#colorLinks)" strokeWidth={3} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardView;
