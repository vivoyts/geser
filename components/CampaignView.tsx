import React, { useState } from 'react';
import { 
  Plus, 
  Trash2, 
  Play, 
  Pause, 
  ExternalLink,
  Target,
  Sparkles,
  Loader2,
  BrainCircuit,
  Globe,
  MessageSquare,
  User
} from 'lucide-react';
import { BacklinkCampaign } from '../types';
import { generateSEOContent } from '../services/geminiService';

interface CampaignViewProps {
  campaigns: BacklinkCampaign[];
  setCampaigns: React.Dispatch<React.SetStateAction<BacklinkCampaign[]>>;
}

const CampaignView: React.FC<CampaignViewProps> = ({ campaigns, setCampaigns }) => {
  const [isCreating, setIsCreating] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [newCampaign, setNewCampaign] = useState({ 
    name: '', 
    url: '', 
    keywords: '',
    type: 'Niche' as 'Profile' | 'Niche' | 'Social' | 'Indexer'
  });

  const handleCreate = async () => {
    if (!newCampaign.name || !newCampaign.url) return;
    
    setIsGenerating(true);
    let aiMetadata = { bio: 'SEO Optimized Bio', comments: ['Great post!', 'Very informative.', 'Thanks for sharing.'] };
    
    try {
      const keywordsArray = newCampaign.keywords.split(',').map(k => k.trim());
      const aiResponse = await generateSEOContent(newCampaign.name, keywordsArray);
      if (aiResponse) aiMetadata = aiResponse;
    } catch (error) {
      console.error("AI Generation failed, using default metadata:", error);
    }

    // Fixed: aiBio and aiComments are now recognized in BacklinkCampaign interface
    const campaign: BacklinkCampaign = {
      id: Date.now().toString(),
      name: newCampaign.name,
      targetUrls: [newCampaign.url],
      keywords: newCampaign.keywords.split(',').map(k => k.trim()),
      type: newCampaign.type,
      status: 'paused',
      progress: 0,
      // Custom metadata for display
      aiBio: aiMetadata.bio,
      aiComments: aiMetadata.comments
    };
    
    setCampaigns([campaign, ...campaigns]);
    setIsCreating(false);
    setNewCampaign({ name: '', url: '', keywords: '', type: 'Niche' });
    setIsGenerating(false);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white">SEO Strategy Projects</h1>
          <p className="text-slate-400 text-sm">Manage GSA engine targets and AI-optimized content.</p>
        </div>
        <button 
          onClick={() => setIsCreating(true)}
          className="bg-blue-600 hover:bg-blue-500 text-white px-6 py-2.5 rounded-xl flex items-center gap-2 font-bold shadow-lg shadow-blue-500/20 transition-all hover:-translate-y-0.5 active:translate-y-0"
        >
          <Plus size={18} /> Create New Campaign
        </button>
      </div>

      {isCreating && (
        <div className="glass-panel p-8 rounded-3xl border-blue-500/30 animate-in zoom-in-95 shadow-2xl">
          <div className="flex items-center gap-3 mb-6">
            <BrainCircuit className="text-blue-400" />
            <h2 className="text-xl font-bold">Campaign Configuration (AI Enabled)</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
             <div className="space-y-2">
                <label className="text-[10px] font-bold text-slate-500 uppercase ml-2">Campaign Name / Niche</label>
                <input type="text" placeholder="e.g. Roblox Booster Niche" value={newCampaign.name} onChange={e => setNewCampaign({...newCampaign, name: e.target.value})} className="w-full bg-slate-900 border border-slate-700 rounded-xl p-3 outline-none focus:border-blue-500 transition-colors" />
             </div>
             <div className="space-y-2">
                <label className="text-[10px] font-bold text-slate-500 uppercase ml-2">Target Landing URL</label>
                <input type="text" placeholder="https://robloxfps.com/boosted/" value={newCampaign.url} onChange={e => setNewCampaign({...newCampaign, url: e.target.value})} className="w-full bg-slate-900 border border-slate-700 rounded-xl p-3 outline-none focus:border-blue-500 transition-colors" />
             </div>
             <div className="space-y-2 md:col-span-2">
                <label className="text-[10px] font-bold text-slate-500 uppercase ml-2">Engine Strategy Type</label>
                <div className="flex gap-2">
                   {['Profile', 'Niche', 'Social', 'Indexer'].map(t => (
                     <button 
                       key={t}
                       onClick={() => setNewCampaign({...newCampaign, type: t as any})}
                       className={`px-4 py-2 rounded-lg text-xs font-bold transition-all border ${newCampaign.type === t ? 'bg-blue-600 border-blue-500 text-white' : 'bg-slate-800 border-slate-700 text-slate-400 hover:border-slate-500'}`}
                     >
                       {t}
                     </button>
                   ))}
                </div>
             </div>
             <div className="space-y-2 md:col-span-2">
                <label className="text-[10px] font-bold text-slate-500 uppercase ml-2">Main Keywords (Comma separated)</label>
                <textarea placeholder="fps boost, roblox unlocker, gaming tools..." value={newCampaign.keywords} onChange={e => setNewCampaign({...newCampaign, keywords: e.target.value})} className="w-full bg-slate-900 border border-slate-700 rounded-xl p-3 outline-none h-24 focus:border-blue-500 transition-colors resize-none" />
             </div>
          </div>
          <div className="flex justify-end gap-4 mt-8 pt-6 border-t border-slate-800">
            <button onClick={() => setIsCreating(false)} className="text-slate-500 text-sm font-bold hover:text-slate-300">Discard</button>
            <button 
              onClick={handleCreate} 
              disabled={isGenerating || !newCampaign.name || !newCampaign.url} 
              className="bg-blue-600 hover:bg-blue-500 text-white px-8 py-3 rounded-xl font-bold flex items-center gap-3 shadow-xl shadow-blue-600/20 disabled:opacity-50"
            >
              {isGenerating ? (
                <>
                  <Loader2 className="animate-spin" size={18} />
                  AI Optimizing Content...
                </>
              ) : (
                <>
                  <Sparkles size={18} />
                  Initialize Campaign
                </>
              )}
            </button>
          </div>
        </div>
      )}

      <div className="space-y-6">
        {/* Updated: Changed (camp: any) to (camp: BacklinkCampaign) since type is now correct */}
        {campaigns.map((camp: BacklinkCampaign) => (
          <div key={camp.id} className="glass-panel p-6 rounded-3xl border border-white/5 flex flex-col gap-6 group hover:border-blue-500/30 transition-all">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-5">
                <div className={`p-4 rounded-2xl transition-all ${camp.status === 'active' ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/20' : 'bg-slate-800 text-slate-500'}`}>
                  {camp.type === 'Indexer' ? <Globe size={24} /> : <Target size={24} />}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-bold text-lg text-slate-100">{camp.name}</h3>
                    <span className="text-[10px] px-2 py-0.5 rounded bg-slate-800 text-slate-400 border border-slate-700 font-mono uppercase">{camp.type}</span>
                  </div>
                  <div className="flex items-center gap-4 mt-1">
                     <span className="text-[10px] font-mono text-slate-500 flex items-center gap-1 uppercase tracking-tighter">
                       <ExternalLink size={10} /> {camp.targetUrls[0]}
                     </span>
                     <span className="text-[10px] text-blue-500 font-bold uppercase">{camp.keywords.slice(0, 3).join(' • ')}</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-6">
                 <div className="text-right">
                    <p className="text-[10px] text-slate-500 font-bold uppercase mb-1">Progress</p>
                    <div className="w-32 h-1.5 bg-slate-800 rounded-full overflow-hidden">
                       <div className="h-full bg-blue-500 transition-all duration-1000 shadow-[0_0_8px_rgba(59,130,246,0.6)]" style={{ width: `${camp.progress}%` }} />
                    </div>
                 </div>
                 <div className="flex gap-2">
                    <button 
                      onClick={() => setCampaigns(prev => prev.map(c => c.id === camp.id ? {...c, status: c.status === 'active' ? 'paused' : 'active'} : c))} 
                      className={`p-3 rounded-xl transition-all ${camp.status === 'active' ? 'bg-yellow-500/10 text-yellow-500 hover:bg-yellow-500/20' : 'bg-green-500/10 text-green-500 hover:bg-green-500/20'}`}
                    >
                      {camp.status === 'active' ? <Pause size={20} /> : <Play size={20} />}
                    </button>
                    <button onClick={() => setCampaigns(prev => prev.filter(c => c.id !== camp.id))} className="p-3 bg-red-950/20 text-red-500 rounded-xl hover:bg-red-900/30 transition-all">
                      <Trash2 size={20} />
                    </button>
                 </div>
              </div>
            </div>

            {/* AI Generated Content Preview */}
            {camp.aiBio && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-slate-800/50">
                <div className="bg-slate-900/40 p-4 rounded-2xl border border-white/5">
                   <div className="flex items-center gap-2 mb-2 text-blue-400">
                      <User size={14} />
                      <span className="text-[10px] font-bold uppercase">AI Generated Bio</span>
                   </div>
                   <p className="text-xs text-slate-400 italic line-clamp-2 leading-relaxed">{camp.aiBio}</p>
                </div>
                <div className="bg-slate-900/40 p-4 rounded-2xl border border-white/5">
                   <div className="flex items-center gap-2 mb-2 text-indigo-400">
                      <MessageSquare size={14} />
                      <span className="text-[10px] font-bold uppercase">AI Comments Rotation</span>
                   </div>
                   <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">{camp.aiComments?.join(' | ')}</p>
                </div>
              </div>
            )}
          </div>
        ))}
        
        {campaigns.length === 0 && (
          <div className="py-32 text-center border-2 border-dashed border-slate-800 rounded-3xl">
             <Target size={48} className="mx-auto text-slate-800 mb-4" />
             <p className="text-slate-600 font-medium">No active SEO strategies found. Start your first GSA-driven campaign.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default CampaignView;