import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useFertiSmart } from '@/context/FertiSmartContext';
import { LANG } from '@/lib/languages';
import TopBar from '@/components/TopBar';
import { generateReport } from '@/lib/generateReport';
import { Download } from 'lucide-react';

export default function Suggestions() {
  const { lang, result, sensors, weather, location, crop, stage, area } = useFertiSmart();
  const L = LANG[lang];
  const navigate = useNavigate();

  const handleDownload = () => {
    if (!result) return;
    generateReport({ result, sensors, weather, crop, stage, area, location });
  };

  if (!result) {
    navigate('/input');
    return null;
  }

  const { fertName, fertDesc, dose, totalDose, cost, warnings, tips, timingText } = result;

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <TopBar step={4} />
      <div className="flex-1 overflow-y-auto p-5 max-w-[600px] mx-auto w-full">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
          <div>
            <h1 className="font-display text-2xl text-fs-g1 mb-1">{L.p4title}</h1>
            <p className="text-sm text-muted-foreground">{L.p4sub}</p>
          </div>

          {/* Fertilizer Recommendation */}
          <div className="bg-card border border-border rounded-2xl p-5 shadow-sm">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-fs-g6 to-fs-g5/50 flex items-center justify-center text-xl flex-shrink-0">🧪</div>
              <div>
                <div className="text-sm font-bold text-fs-g1">{L.fertTitle}</div>
                <div className="text-xs text-muted-foreground">{L.fertSub}</div>
              </div>
            </div>
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 border border-green-300 rounded-xl p-4 flex items-center gap-3 mb-4">
              <span className="text-3xl">🌾</span>
              <div>
                <div className="font-bold text-fs-g1">{fertName}</div>
                <div className="text-xs text-muted-foreground">{fertDesc}</div>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-2.5">
              <div className="bg-fs-g6/30 border border-border rounded-lg p-3 text-center">
                <div className="font-display text-xl text-fs-g1">{dose.toFixed(0)}</div>
                <div className="text-[0.65rem] text-muted-foreground uppercase font-semibold tracking-wide">kg / ha</div>
              </div>
              <div className="bg-fs-g6/30 border border-border rounded-lg p-3 text-center">
                <div className="font-display text-xl text-fs-g1">{totalDose}</div>
                <div className="text-[0.65rem] text-muted-foreground uppercase font-semibold tracking-wide">kg Total</div>
              </div>
              <div className="bg-fs-g6/30 border border-border rounded-lg p-3 text-center">
                <div className="font-display text-xl text-fs-g1">3 days</div>
                <div className="text-[0.65rem] text-muted-foreground uppercase font-semibold tracking-wide">Apply Within</div>
              </div>
            </div>
          </div>

          {/* Timing */}
          <div className="bg-card border border-border rounded-2xl p-5 shadow-sm">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-yellow-100 to-amber-100 flex items-center justify-center text-xl flex-shrink-0">⏰</div>
              <div>
                <div className="text-sm font-bold text-fs-g1">{L.timingTitle}</div>
                <div className="text-xs text-muted-foreground">{L.timingSub}</div>
              </div>
            </div>
            <div className="bg-green-50 border border-green-200 rounded-lg p-3 flex gap-2.5 items-start text-sm text-green-900 leading-relaxed">
              <span>🌅</span>
              <span>{timingText}</span>
            </div>
          </div>

          {/* Warnings */}
          <div className="bg-card border border-border rounded-2xl p-5 shadow-sm">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-red-100 flex items-center justify-center text-xl flex-shrink-0">⚠️</div>
              <div>
                <div className="text-sm font-bold text-fs-g1">{L.warnTitle}</div>
                <div className="text-xs text-muted-foreground">{L.warnSub}</div>
              </div>
            </div>
            <div className="space-y-2">
              {warnings.map((w, i) => (
                <div
                  key={i}
                  className={`flex gap-2.5 items-start p-3 rounded-lg text-sm leading-relaxed ${
                    w.type === 'danger' ? 'bg-red-50 border border-red-200 text-red-900' :
                    w.type === 'warn' ? 'bg-amber-50 border border-amber-200 text-amber-900' :
                    'bg-green-50 border border-green-200 text-green-900'
                  }`}
                >
                  <span className="flex-shrink-0">{w.icon}</span>
                  <span>{w.text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Eco Tips */}
          <div className="bg-card border border-border rounded-2xl p-5 shadow-sm">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-teal-100 flex items-center justify-center text-xl flex-shrink-0">🌍</div>
              <div>
                <div className="text-sm font-bold text-fs-g1">{L.tipsTitle}</div>
                <div className="text-xs text-muted-foreground">Sustainable farming for your region</div>
              </div>
            </div>
            <div className="space-y-0">
              {tips.map((t, i) => (
                <div key={i} className="flex gap-2.5 items-start py-2.5 border-b border-fs-g6 last:border-none text-sm text-foreground leading-relaxed">
                  <div className="w-2 h-2 rounded-full bg-fs-g4 flex-shrink-0 mt-1.5" />
                  <span>{t}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Cost */}
          <div className="bg-card border border-border rounded-2xl p-5 shadow-sm">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-yellow-100 to-amber-100 flex items-center justify-center text-xl flex-shrink-0">💰</div>
              <div>
                <div className="text-sm font-bold text-fs-g1">{L.costTitle}</div>
                <div className="text-xs text-muted-foreground">Approximate market price</div>
              </div>
            </div>
            <div className="flex items-baseline gap-1 mb-1">
              <span className="text-sm text-muted-foreground">₹</span>
              <span className="font-display text-4xl text-fs-g1">{cost.toLocaleString('en-IN')}</span>
            </div>
            <p className="text-xs text-muted-foreground">
              For {totalDose} kg of {fertName} at approx. ₹{Math.round(cost / totalDose)}/kg
            </p>
          </div>

          {/* Download PDF */}
          <button
            onClick={handleDownload}
            className="w-full bg-primary text-primary-foreground rounded-2xl py-3.5 text-sm font-semibold hover:bg-primary/90 transition-all mt-2 flex items-center justify-center gap-2"
          >
            <Download className="w-4 h-4" />
            Download PDF Report
          </button>

          {/* Restart */}
          <button
            onClick={() => navigate('/input')}
            className="w-full bg-transparent text-fs-g3 border-[1.5px] border-border rounded-2xl py-3.5 text-sm font-semibold hover:border-fs-g4 hover:text-fs-g2 transition-all"
          >
            {L.restartBtn}
          </button>
        </motion.div>
      </div>
    </div>
  );
}
