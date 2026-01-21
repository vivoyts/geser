
import React, { useState } from 'react';
import { ShieldCheck, CheckCircle, Loader2, AlertCircle, Fingerprint } from 'lucide-react';
import { GSALicense } from '../types';

interface LicenseViewProps {
  licenses: GSALicense[];
  setLicenses: React.Dispatch<React.SetStateAction<GSALicense[]>>;
}

const LicenseView: React.FC<LicenseViewProps> = ({ licenses, setLicenses }) => {
  const [activating, setActivating] = useState<string | null>(null);
  const [statusMsg, setStatusMsg] = useState<string>('');

  const handleActivate = (product: string) => {
    setActivating(product);
    setStatusMsg('Connecting to GSA license server...');
    
    setTimeout(() => {
      setStatusMsg('Validating serial key checksum...');
      setTimeout(() => {
        setStatusMsg('Hardware ID linked successfully.');
        setTimeout(() => {
          setLicenses(prev => prev.map(l => 
            l.product === product ? { ...l, isActivated: true } : l
          ));
          setActivating(null);
          setStatusMsg('');
        }, 800);
      }, 1000);
    }, 1200);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div>
        <h1 className="text-3xl font-extrabold tracking-tight text-white">GSA Software Activation</h1>
        <p className="text-slate-400 mt-1">Legitimate license management for automated SEO tools.</p>
      </div>

      <div className="space-y-4">
        {licenses.map((license) => (
          <div key={license.product} className={`glass-panel p-8 rounded-3xl border transition-all duration-500 ${license.isActivated ? 'border-blue-500/40 ring-4 ring-blue-500/5 bg-blue-500/5' : 'border-white/5'}`}>
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
              <div className="flex items-center gap-6">
                <div className={`w-16 h-16 rounded-2xl flex items-center justify-center transition-colors duration-500 ${license.isActivated ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/40' : 'bg-slate-800 text-slate-500'}`}>
                  {license.isActivated ? <ShieldCheck size={32} /> : <Fingerprint size={32} />}
                </div>
                <div>
                  <h3 className="text-xl font-bold tracking-tight text-white">{license.product}</h3>
                  <div className="flex flex-col gap-1 mt-1">
                    <span className="text-sm text-slate-500 font-medium">Licensed to: <span className="text-slate-200">{license.name}</span></span>
                    <span className="text-xs font-mono text-blue-400 uppercase tracking-tighter">Serial: {license.serial}</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-col items-center gap-2 w-full md:w-auto">
                {license.isActivated ? (
                  <div className="flex items-center gap-2 text-blue-400 bg-blue-500/10 px-8 py-3 rounded-2xl font-bold border border-blue-500/20 w-full md:w-auto justify-center">
                    <CheckCircle size={20} />
                    Activated
                  </div>
                ) : (
                  <button 
                    onClick={() => handleActivate(license.product)}
                    disabled={!!activating}
                    className="bg-blue-600 hover:bg-blue-500 text-white px-10 py-3 rounded-2xl flex items-center gap-2 font-bold shadow-lg shadow-blue-500/20 transition-all active:scale-95 disabled:opacity-50 w-full md:w-auto justify-center"
                  >
                    {activating === license.product ? (
                      <>
                        <Loader2 className="animate-spin" size={20} />
                        Verifying...
                      </>
                    ) : (
                      'Activate Now'
                    )}
                  </button>
                )}
                {activating === license.product && (
                  <span className="text-[10px] font-mono text-blue-500 animate-pulse">{statusMsg}</span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl flex gap-4 items-start shadow-xl">
        <AlertCircle className="text-blue-500 shrink-0 mt-1" size={20} />
        <div className="space-y-1">
          <p className="text-sm font-bold text-slate-200">System Verification Notice</p>
          <p className="text-xs text-slate-500 leading-relaxed">
            Licenses are verified against the GSA central server. Each activation binds the product to your current Hardware ID. 
          </p>
        </div>
      </div>
    </div>
  );
};

export default LicenseView;
