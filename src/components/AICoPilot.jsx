import { useEffect, useState } from 'react';
import {
  Brain, AlertTriangle, Route, CheckCircle2, X,
  Loader2, Zap, Clock, Leaf, DollarSign, Thermometer,
  Shield, TrendingDown,
} from 'lucide-react';
import { aiMessages } from '../data/mockData';

export default function AICoPilot({ rerouted, onAccept, onDismiss }) {
  const [stage, setStage] = useState('analyzing');
  const [typedAlert, setTypedAlert] = useState('');
  const [typedRec, setTypedRec] = useState('');
  const [showRec, setShowRec] = useState(false);

  // Typing effect for alert
  useEffect(() => {
    if (stage !== 'alert') return;
    const text = aiMessages.alert;
    let i = 0;
    const timer = setInterval(() => {
      setTypedAlert(text.slice(0, i + 1));
      i++;
      if (i >= text.length) {
        clearInterval(timer);
        setTimeout(() => {
          setShowRec(true);
          let j = 0;
          const recText = aiMessages.recommendation;
          const recTimer = setInterval(() => {
            setTypedRec(recText.slice(0, j + 1));
            j++;
            if (j >= recText.length) clearInterval(recTimer);
          }, 10);
        }, 500);
      }
    }, 12);
    return () => clearInterval(timer);
  }, [stage]);

  // Analyzing → Alert
  useEffect(() => {
    const t = setTimeout(() => setStage('alert'), 1600);
    return () => clearTimeout(t);
  }, []);

  // Resolution
  useEffect(() => {
    if (rerouted) setStage('resolved');
  }, [rerouted]);

  return (
    <div className="absolute top-4 right-4 bottom-4 w-[420px] z-[2000] slide-in">
      <div className="h-full rounded-2xl bg-[#0a0a0a]/80 backdrop-blur-3xl shadow-[0_20px_60px_rgba(0,0,0,0.8)] flex flex-col overflow-hidden border border-white/[0.05] relative group">
        
        {/* Animated Glow Border */}
        <div className="absolute inset-0 pointer-events-none rounded-2xl border border-transparent [background:linear-gradient(45deg,transparent,rgba(6,182,212,0.1),transparent)_border-box] [mask:linear-gradient(#fff_0_0)_padding-box,linear-gradient(#fff_0_0)] mask-composite-exclude group-hover:[background:linear-gradient(45deg,transparent,rgba(6,182,212,0.3),transparent)_border-box] transition-all duration-500" />
        
        {/* Header */}
        <div className={`px-5 py-4 border-b flex items-center justify-between relative z-10 ${
          stage === 'resolved' ? 'border-emerald-500/20 bg-emerald-500/5' : 'border-red-500/20 bg-red-500/5'
        }`}>
          <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-current to-transparent opacity-20" style={{ color: stage === 'resolved' ? '#10b981' : '#ef4444' }} />
          
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center border ${
              stage === 'resolved'
                ? 'bg-emerald-500/10 border-emerald-500/20 shadow-[0_0_15px_rgba(16,185,129,0.2)]'
                : stage === 'analyzing'
                ? 'bg-purple-500/10 border-purple-500/20 shadow-[0_0_15px_rgba(168,85,247,0.2)]'
                : 'bg-red-500/10 border-red-500/20 shadow-[0_0_15px_rgba(239,68,68,0.2)]'
            }`}>
              {stage === 'resolved' ? <CheckCircle2 className="w-5 h-5 text-emerald-400" /> :
               stage === 'analyzing' ? <Loader2 className="w-5 h-5 text-purple-400 animate-spin" /> :
               <Brain className="w-5 h-5 text-red-400 animate-pulse" />}
            </div>
            <div>
              <h2 className="text-sm font-bold text-white tracking-widest uppercase">AETHER Co-Pilot</h2>
              <p className="text-xs font-mono text-gray-400 tracking-widest mt-0.5">
                {stage === 'analyzing' ? '◉ ANALYZING THREAT...' :
                 stage === 'resolved' ? '◉ RESOLUTION APPLIED' : '◉ THREAT DETECTED'}
              </p>
            </div>
          </div>
          <button onClick={onDismiss} className="p-2 rounded-lg hover:bg-white/5 transition-colors">
            <X className="w-4 h-4 text-gray-400 hover:text-white" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4 relative z-10">
          {/* Analyzing */}
          {stage === 'analyzing' && (
            <div className="flex flex-col items-center justify-center py-16 space-y-6">
              <div className="relative">
                <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-purple-500/10 to-cyan-500/10 flex items-center justify-center border border-purple-500/20 shadow-[0_0_30px_rgba(168,85,247,0.15)]">
                  <Loader2 className="w-10 h-10 text-cyan-400 animate-spin" />
                </div>
                <div className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-red-500 animate-ping shadow-[0_0_10px_rgba(239,68,68,0.8)]" />
              </div>
              <p className="text-sm text-cyan-400 font-mono tracking-widest uppercase">Analyzing threat vectors...</p>
              <div className="flex gap-2">
                {[0, 150, 300].map(d => (
                  <div key={d} className={`w-2 h-2 bg-cyan-400 rounded-full animate-bounce shadow-[0_0_8px_rgba(34,211,238,0.8)]`} style={{ animationDelay: `${d}ms` }} />
                ))}
              </div>
            </div>
          )}

          {/* Alert + Recommendation */}
          {stage === 'alert' && (
            <>
              <div className="rounded-xl border border-red-500/20 bg-red-500/5 p-4 shadow-[0_0_20px_rgba(239,68,68,0.05)] relative overflow-hidden">
                <div className="absolute top-0 left-0 w-1 h-full bg-red-500/50" />
                <div className="flex items-start gap-3 pl-2">
                  <AlertTriangle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5 animate-pulse" />
                  <div>
                    <p className="text-xs font-bold text-red-400 uppercase tracking-widest mb-2 flex items-center gap-2">
                      Critical — Priority 1
                      <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-ping" />
                    </p>
                    <p className="text-sm text-gray-200 leading-relaxed font-medium">
                      {typedAlert}
                      {typedAlert.length < aiMessages.alert.length && <span className="typing-cursor" />}
                    </p>
                  </div>
                </div>
              </div>

              {showRec && (
                <div className="rounded-xl border border-cyan-500/20 bg-[#0a0a0a]/50 p-4 shadow-[0_0_20px_rgba(6,182,212,0.05)] relative overflow-hidden slide-up">
                  <div className="absolute top-0 left-0 w-1 h-full bg-cyan-500/50" />
                  <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-transparent pointer-events-none" />
                  <div className="flex items-start gap-3 pl-2 relative z-10">
                    <Route className="w-5 h-5 text-cyan-400 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs font-bold text-cyan-400 uppercase tracking-widest mb-2">AI Recommendation</p>
                      <p className="text-sm text-gray-200 leading-relaxed font-medium">
                        {typedRec}
                        {typedRec.length < aiMessages.recommendation.length && <span className="typing-cursor" />}
                      </p>
                    </div>
                  </div>

                  {typedRec.length >= aiMessages.recommendation.length && (
                    <div className="mt-4 grid grid-cols-4 gap-2 relative z-10 slide-up">
                      {[
                        { icon: Clock, val: '+1.5h', label: 'Transit', color: 'text-amber-400' },
                        { icon: Leaf, val: '+12kg', label: 'CO₂', color: 'text-orange-400' },
                        { icon: DollarSign, val: '$50K', label: 'Saved', color: 'text-emerald-400' },
                        { icon: Shield, val: '10K', label: 'Doses', color: 'text-cyan-400' },
                      ].map((item, i) => (
                        <div key={i} className="rounded-xl bg-white/[0.03] border border-white/[0.05] p-3 text-center transition-all duration-300 hover:bg-white/[0.05] hover:scale-105">
                          <item.icon className={`w-5 h-5 mx-auto mb-2 ${item.color}`} />
                          <p className={`text-sm font-bold font-mono ${item.color}`}>{item.val}</p>
                          <p className="text-[10px] text-gray-500 uppercase tracking-widest mt-1">{item.label}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </>
          )}

          {/* Resolved */}
          {stage === 'resolved' && (
            <div className="space-y-4">
              <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-4 shadow-[0_0_20px_rgba(16,185,129,0.05)] relative overflow-hidden slide-in">
                <div className="absolute top-0 left-0 w-1 h-full bg-emerald-500/50" />
                <div className="flex items-start gap-3 pl-2">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-bold text-emerald-400 uppercase tracking-widest mb-2">Resolution Applied</p>
                    <p className="text-sm text-gray-200 leading-relaxed font-medium">{aiMessages.resolved}</p>
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3 slide-up" style={{ animationDelay: '100ms' }}>
                <div className="rounded-xl bg-white/[0.02] border border-emerald-500/20 p-5 text-center shadow-[0_0_15px_rgba(16,185,129,0.1)] relative overflow-hidden group">
                  <div className="absolute inset-0 bg-gradient-to-t from-emerald-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  <Shield className="w-8 h-8 text-emerald-400 mx-auto mb-2 drop-shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
                  <p className="text-2xl font-bold text-emerald-400 font-mono tracking-wider">SAFE</p>
                  <p className="text-xs text-gray-400 uppercase tracking-widest mt-1">Cold Chain Status</p>
                </div>
                <div className="rounded-xl bg-white/[0.02] border border-cyan-500/20 p-5 text-center shadow-[0_0_15px_rgba(6,182,212,0.1)] relative overflow-hidden group">
                  <div className="absolute inset-0 bg-gradient-to-t from-cyan-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  <TrendingDown className="w-8 h-8 text-cyan-400 mx-auto mb-2 drop-shadow-[0_0_8px_rgba(6,182,212,0.5)]" />
                  <p className="text-2xl font-bold text-cyan-400 font-mono tracking-wider">$50K</p>
                  <p className="text-xs text-gray-400 uppercase tracking-widest mt-1">Loss Prevented</p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Action Button */}
        {stage === 'alert' && showRec && typedRec.length >= aiMessages.recommendation.length && (
          <div className="p-4 border-t border-white/[0.05] bg-black/20 backdrop-blur-xl relative z-10 slide-up">
            <button
              id="btn-accept-reroute"
              onClick={onAccept}
              className="w-full relative overflow-hidden group rounded-xl"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-emerald-600 via-emerald-500 to-cyan-500 opacity-90 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0IiBoZWlnaHQ9IjQiPgo8cmVjdCB3aWR0aD0iNCIgaGVpZ2h0PSI0IiBmaWxsPSIjZmZmIiBmaWxsLW9wYWNpdHk9IjAuMDUiLz4KPC9zdmc+')] opacity-30 group-hover:opacity-10 transition-opacity" />
              <div className="relative flex items-center justify-center gap-2 py-4 px-4 text-white font-bold text-xs tracking-widest shadow-[0_0_20px_rgba(16,185,129,0.4)] transition-all duration-300 group-hover:shadow-[0_0_30px_rgba(16,185,129,0.6)] transform group-hover:-translate-y-0.5">
                <Zap className="w-5 h-5 fill-white animate-pulse" />
                EXECUTE AI REROUTE PROTOCOL
              </div>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
