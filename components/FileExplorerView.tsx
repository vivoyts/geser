
import React, { useState } from 'react';
import { FileUp, FileCode, Trash2, Search, CheckCircle, ExternalLink } from 'lucide-react';
import { URLListFile } from '../types';

interface FileExplorerViewProps {
  files: URLListFile[];
  setFiles: React.Dispatch<React.SetStateAction<URLListFile[]>>;
}

const FileExplorerView: React.FC<FileExplorerViewProps> = ({ files, setFiles }) => {
  const [filter, setFilter] = useState<'All' | 'Identified' | 'Verified'>('All');
  const [viewingFile, setViewingFile] = useState<URLListFile | null>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const uploaded = e.target.files;
    if (!uploaded) return;

    Array.from(uploaded).forEach(file => {
      const reader = new FileReader();
      reader.onload = (event) => {
        const text = event.target?.result as string;
        const urls = text.split(/\r?\n/).filter(line => line.trim() !== '');
        
        const type: 'Identified' | 'Verified' = file.name.toLowerCase().includes('verified') ? 'Verified' : 'Identified';
        
        const newFile: URLListFile = {
          name: file.name,
          type: type,
          count: urls.length,
          urls: urls.slice(0, 100), // Store preview
          uploadDate: new Date().toLocaleDateString()
        };

        setFiles(prev => [newFile, ...prev]);
      };
      reader.readAsText(file);
    });
  };

  const filteredFiles = filter === 'All' ? files : files.filter(f => f.type === filter);

  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight">URL Lists (.sl)</h1>
          <p className="text-slate-400 mt-1">Upload and manage your GSA SER Identified and Verified site lists.</p>
        </div>
        <div className="flex gap-4">
          <div className="flex bg-slate-800 rounded-xl p-1 border border-slate-700">
            {['All', 'Identified', 'Verified'].map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f as any)}
                className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${filter === f ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-slate-200'}`}
              >
                {f}
              </button>
            ))}
          </div>
          <label className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white px-6 py-3 rounded-2xl cursor-pointer font-bold shadow-lg shadow-blue-500/20 transition-all active:scale-95">
            <FileUp size={20} />
            Import Lists
            <input type="file" multiple accept=".sl,.txt" className="hidden" onChange={handleFileUpload} />
          </label>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredFiles.map((file, idx) => (
          <div key={idx} className="glass-panel p-6 rounded-3xl border border-white/5 group hover:border-blue-500/20 transition-all cursor-pointer" onClick={() => setViewingFile(file)}>
            <div className="flex justify-between items-start mb-4">
              <div className={`p-3 rounded-2xl ${file.type === 'Verified' ? 'bg-green-500/10 text-green-400' : 'bg-purple-500/10 text-purple-400'}`}>
                {file.type === 'Verified' ? <CheckCircle size={24} /> : <Search size={24} />}
              </div>
              <button 
                onClick={(e) => { e.stopPropagation(); setFiles(prev => prev.filter((_, i) => i !== idx)); }}
                className="p-2 text-slate-600 hover:text-red-400 transition-colors opacity-0 group-hover:opacity-100"
              >
                <Trash2 size={16} />
              </button>
            </div>
            <h3 className="font-bold text-lg truncate mb-1">{file.name}</h3>
            <div className="flex items-center gap-4 text-xs font-mono text-slate-500">
              <span>{file.count.toLocaleString()} URLs</span>
              <span>{file.uploadDate}</span>
            </div>
            <div className="mt-6 flex justify-between items-center text-xs font-bold text-blue-400 uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-all">
              <span>Inspect Content</span>
              <ExternalLink size={14} />
            </div>
          </div>
        ))}

        {filteredFiles.length === 0 && (
          <div className="col-span-full py-20 text-center glass-panel rounded-3xl border-dashed border-2 border-slate-800">
            <FileCode size={48} className="mx-auto mb-4 text-slate-700" />
            <p className="text-slate-500">No URL list files found. Please import your .sl files.</p>
          </div>
        )}
      </div>

      {/* File Detail Modal */}
      {viewingFile && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/80 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="glass-panel w-full max-w-4xl max-h-[80vh] rounded-3xl flex flex-col overflow-hidden shadow-2xl border-white/10">
            <div className="p-8 border-b border-slate-800 flex justify-between items-center">
              <div>
                <h2 className="text-2xl font-bold">{viewingFile.name}</h2>
                <p className="text-sm text-slate-400">Type: <span className={viewingFile.type === 'Verified' ? 'text-green-400' : 'text-purple-400'}>{viewingFile.type}</span> • Total Rows: {viewingFile.count}</p>
              </div>
              <button onClick={() => setViewingFile(null)} className="p-2 bg-slate-800 rounded-full hover:bg-slate-700 transition-colors">
                <Trash2 className="rotate-45" size={24} />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-8 bg-slate-950/50 font-mono text-xs leading-relaxed custom-scrollbar">
              <div className="space-y-1">
                {viewingFile.urls.map((url, i) => (
                  <div key={i} className="py-1 border-b border-white/5 text-slate-400 hover:text-white transition-colors truncate">
                    <span className="text-slate-600 mr-4">{(i + 1).toString().padStart(3, '0')}</span>
                    {url}
                  </div>
                ))}
                {viewingFile.count > viewingFile.urls.length && (
                  <p className="text-slate-600 mt-4 italic">... and {(viewingFile.count - viewingFile.urls.length).toLocaleString()} more links</p>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default FileExplorerView;
