
import React, { useState } from 'react';
import { 
  FileText, 
  RefreshCw, 
  Copy, 
  Settings2,
  Rocket,
  PlusCircle,
  X,
  History,
  ShieldCheck
} from 'lucide-react';
import { SITEMAP_TEMPLATES } from '../constants';

interface SitemapViewProps {
  processedHistory: string[];
  setProcessedHistory: React.Dispatch<React.SetStateAction<string[]>>;
}

const SitemapView: React.FC<SitemapViewProps> = ({ processedHistory, setProcessedHistory }) => {
  const [urls, setUrls] = useState('');
  const [templates, setTemplates] = useState(SITEMAP_TEMPLATES);
  const [customTemplate, setCustomTemplate] = useState('');
  const [generatedLinks, setGeneratedLinks] = useState<string[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [preventDuplicates, setPreventDuplicates] = useState(true);

  const handleGenerate = () => {
    setIsProcessing(true);
    const urlList = urls.split(/\n/).filter(u => u.trim() !== '');
    
    setTimeout(() => {
      const links: string[] = [];
      urlList.forEach(u => {
        templates.forEach(t => {
          // Use replaceAll to support multiple {url} tags in one template
          const generated = t.split('{url}').join(u.trim());
          
          if (preventDuplicates) {
            if (!processedHistory.includes(generated)) {
              links.push(generated);
            }
          } else {
            links.push(generated);
          }
        });
      });

      setGeneratedLinks(links);
      setProcessedHistory(prev => Array.from(new Set([...prev, ...links])));
      setIsProcessing(false);
    }, 1200);
  };

  const addTemplate = () => {
    if (customTemplate && customTemplate.includes('{url}') && !templates.includes(customTemplate)) {
      setTemplates([...templates, customTemplate]);
      setCustomTemplate('');
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-white">Sitemap to Backlink</h1>
          <p className="text-slate-400 mt-1">Mass indexing signal generator with multi-tag replacement support.</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 bg-slate-800 px-4 py-3 rounded-2xl border border-slate-700">
             <ShieldCheck size={16} className={preventDuplicates ? "text-blue-400" : "text-slate-500"} />
             <span className="text-xs font-bold uppercase tracking-wider text-slate-300">Deduplication</span>
             <button 
               onClick={() => setPreventDuplicates(!preventDuplicates)}
               className={`w-10 h-5 rounded-full relative transition-colors ${preventDuplicates ? 'bg-blue-600' : 'bg-slate-600'}`}
             >
               <div className={`absolute top-1 w-3 h-3 bg-white rounded-full transition-all ${preventDuplicates ? 'left-6' : 'left-1'}`} />
             </button>
          </div>
          <button 
            onClick={handleGenerate}
            disabled={isProcessing || !urls}
            className="bg-indigo-600 hover:bg-indigo-500 text-white px-8 py-4 rounded-2xl flex items-center gap-2 font-bold shadow-lg shadow-indigo-500/20 transition-all active:scale-95 disabled:opacity-50"
          >
            {isProcessing ? <RefreshCw className="animate-spin" /> : <Rocket size={20} />}
            Run Generator
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-6">
          <div className="glass-panel p-6 rounded-3xl border border-white/5">
            <label className="flex items-center gap-2 text-sm font-bold text-slate-400 uppercase mb-4">
              <FileText size={16} />
              Input URLs (One per line)
            </label>
            <textarea 
              rows={8}
              value={urls}
              onChange={e => setUrls(e.target.value)}
              placeholder="https://example.com/page-1&#10;https://example.com/page-2"
              className="w-full bg-slate-900 border border-slate-700 rounded-2xl p-4 focus:ring-2 focus:ring-indigo-500 outline-none resize-none font-mono text-sm leading-relaxed"
            />
          </div>

          <div className="glass-panel p-6 rounded-3xl border border-white/5">
            <div className="flex justify-between items-center mb-4">
              <label className="flex items-center gap-2 text-sm font-bold text-slate-400 uppercase">
                <Settings2 size={16} />
                Link Templates
              </label>
              <span className="text-[10px] bg-indigo-500/20 text-indigo-400 px-2 py-0.5 rounded font-mono font-bold">
                {templates.length} Active
              </span>
            </div>
            <div className="space-y-2 mb-4 max-h-48 overflow-y-auto pr-2 custom-scrollbar">
              {templates.map((temp) => (
                <div key={temp} className="flex items-center justify-between gap-3 p-3 bg-slate-900/50 rounded-xl border border-slate-800">
                  <span className="text-xs font-mono truncate text-slate-400 italic">{temp}</span>
                  <button onClick={() => setTemplates(templates.filter((t) => t !== temp))} className="text-slate-600 hover:text-red-400"><X size={14} /></button>
                </div>
              ))}
            </div>
            <div className="flex gap-2">
              <input value={customTemplate} onChange={e => setCustomTemplate(e.target.value)} placeholder="https://api.com?url={url}" className="flex-1 bg-slate-900 border border-slate-700 rounded-xl p-3 text-xs font-mono outline-none" />
              <button onClick={addTemplate} className="p-3 bg-slate-800 hover:bg-slate-700 rounded-xl text-slate-200"><PlusCircle size={20} /></button>
            </div>
          </div>
        </div>

        <div className="glass-panel rounded-3xl p-8 flex flex-col h-full relative overflow-hidden border border-white/5">
          <div className="flex justify-between items-center mb-6">
            <div className="flex items-center gap-3">
              <History size={20} className="text-indigo-400" />
              <h3 className="text-xl font-bold text-white">Generator Output</h3>
            </div>
            {generatedLinks.length > 0 && (
              <button onClick={() => navigator.clipboard.writeText(generatedLinks.join('\n'))} className="text-xs font-bold text-indigo-400 flex items-center gap-1 hover:text-indigo-300"><Copy size={14} /> Copy All</button>
            )}
          </div>
          <div className="flex-1 bg-slate-950/50 rounded-2xl border border-slate-800 p-4 font-mono text-[10px] overflow-y-auto max-h-[500px] space-y-1 custom-scrollbar">
            {generatedLinks.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-slate-600 italic">No output generated yet.</div>
            ) : (
              generatedLinks.map((link, i) => (
                <div key={`${link}-${i}`} className="py-1 border-b border-white/5 text-slate-400 truncate flex items-center gap-2">
                   <div className="w-1.5 h-1.5 rounded-full bg-indigo-500 shadow-[0_0_5px_rgba(99,102,241,0.5)]" />
                   {link}
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SitemapView;
