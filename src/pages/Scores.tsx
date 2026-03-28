import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useFertiSmart } from '@/context/FertiSmartContext';
import { LANG } from '@/lib/languages';
import TopBar from '@/components/TopBar';

export default function Scores() {
  const { lang, sensors, result } = useFertiSmart();
  const L = LANG[lang];
  const navigate = useNavigate();

  if (!result) {
    navigate('/input');
    return null;
  }

  const { overall, grade, eco, nDef, pDef, kDef } = result;
  const N = sensors.N || 42;
  const P = sensors.P || 28;
  const K = sensors.K || 65;
  const moisture = sensors.moisture || 65;

  const ringCircumference = 2 * Math.PI * 52;
  const ringOffset = ringCircumference - (ringCircumference * overall / 100);

  const nStatus = nDef > 20 ? 'LOW' : nDef > 10 ? 'MED' : 'OPT';
  const pStatus = pDef > 15 ? 'MED' : 'OPT';
  const kStatus = kDef > 10 ? 'MED' : 'OPT';
  const nBadge = nDef > 20 ? 'bg-red-100 text-red-700' : nDef > 10 ? 'bg-yellow-100 text-yellow-700' : 'bg-green-100 text-green-700';
  const pBadge = pDef > 15 ? 'bg-yellow-100 text-yellow-700' : 'bg-green-100 text-green-700';
  const kBadge = kDef > 10 ? 'bg-yellow-100 text-yellow-700' : 'bg-green-100 text-green-700';

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <TopBar step={3} />
      <div className="flex-1 overflow-y-auto p-5 max-w-[600px] mx-auto w-full">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="font-display text-2xl text-fs-g1 mb-1">{L.p3title}</h1>
          <p className="text-sm text-muted-foreground mb-5">{L.p3sub}</p>

          {/* Overall Score Hero */}
          <div className="bg-gradient-to-br from-fs-g1 to-fs-g2 rounded-2xl p-7 mb-4 text-center relative overflow-hidden">
            <div className="absolute inset-0 pointer-events-none">
              <div className="absolute top-[30%] right-[30%] w-[200px] h-[200px] bg-fs-g4/20 rounded-full blur-[80px]" />
            </div>
            <div className="relative z-10">
              <div className="w-[130px] h-[130px] mx-auto mb-3 relative">
                <svg viewBox="0 0 120 120" width="130" height="130" className="-rotate-90">
                  <circle cx="60" cy="60" r="52" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="10" />
                  <circle
                    cx="60" cy="60" r="52" fill="none"
                    stroke="hsl(153,45%,50%)" strokeWidth="10" strokeLinecap="round"
                    strokeDasharray={ringCircumference}
                    strokeDashoffset={ringOffset}
                    className="transition-all duration-1000"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="font-display text-4xl text-white leading-none">{overall}</span>
                  <span className="text-xs text-fs-g5 font-semibold tracking-wide">Grade {grade}</span>
                </div>
              </div>
              <div className="font-display text-lg text-white">{L.overallLabel}</div>
              <div className="text-xs text-white/50">{L.overallDesc}</div>
            </div>
          </div>

          {/* Score Cards */}
          <div className="grid grid-cols-2 gap-3 mb-4">
            {/* NPK Status - Full width */}
            <div className="col-span-2 bg-card border border-border rounded-2xl p-5 shadow-sm">
              <div className="text-xs font-bold text-muted-foreground uppercase tracking-wide mb-3">{L.npkTitle}</div>
              <div className="space-y-2.5">
                {[
                  { label: 'N', val: Math.round(N), pct: Math.min(N, 100), badge: nStatus, badgeClass: nBadge, barClass: 'bg-blue-500' },
                  { label: 'P', val: Math.round(P), pct: Math.min(P * 2, 100), badge: pStatus, badgeClass: pBadge, barClass: 'bg-violet-500' },
                  { label: 'K', val: Math.round(K), pct: Math.min(K, 100), badge: kStatus, badgeClass: kBadge, barClass: 'bg-amber-500' },
                ].map((row) => (
                  <div key={row.label} className="flex items-center gap-2">
                    <span className="text-xs font-bold text-muted-foreground w-4">{row.label}</span>
                    <div className="flex-1 bg-fs-g6/50 rounded-full h-1.5">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${row.pct}%` }}
                        transition={{ duration: 0.8, delay: 0.3 }}
                        className={`h-1.5 rounded-full ${row.barClass}`}
                      />
                    </div>
                    <span className="text-xs font-semibold text-fs-g2 min-w-[32px] text-right">{row.val}</span>
                    <span className={`text-[0.6rem] font-bold px-1.5 py-0.5 rounded-md ${row.badgeClass}`}>{row.badge}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Moisture */}
            <div className="bg-card border border-border rounded-2xl p-4 shadow-sm">
              <div className="flex justify-between items-center mb-2">
                <span className="text-xs font-bold text-muted-foreground uppercase tracking-wide">{L.moistTitle}</span>
                <span className="text-[0.65rem] font-bold px-2 py-0.5 rounded-full bg-green-100 text-green-700">GOOD</span>
              </div>
              <div className="font-display text-3xl text-fs-g1">{Math.round(moisture)}<span className="text-sm text-muted-foreground">%</span></div>
              <div className="mt-2 bg-fs-g6/50 rounded-full h-1.5">
                <motion.div initial={{ width: 0 }} animate={{ width: `${moisture}%` }} transition={{ duration: 0.8 }} className="h-1.5 rounded-full bg-cyan-500" />
              </div>
            </div>

            {/* Soil pH */}
            <div className="bg-card border border-border rounded-2xl p-4 shadow-sm">
              <div className="flex justify-between items-center mb-2">
                <span className="text-xs font-bold text-muted-foreground uppercase tracking-wide">{L.phTitle}</span>
                <span className="text-[0.65rem] font-bold px-2 py-0.5 rounded-full bg-green-100 text-green-700">NEUTRAL</span>
              </div>
              <div className="font-display text-3xl text-fs-g1">6.8</div>
              <div className="mt-2 bg-fs-g6/50 rounded-full h-1.5">
                <motion.div initial={{ width: 0 }} animate={{ width: '68%' }} transition={{ duration: 0.8 }} className="h-1.5 rounded-full bg-fs-g4" />
              </div>
            </div>

            {/* Soil Health */}
            <div className="bg-card border border-border rounded-2xl p-4 shadow-sm">
              <div className="flex justify-between items-center mb-2">
                <span className="text-xs font-bold text-muted-foreground uppercase tracking-wide">{L.healthTitle}</span>
                <span className="text-[0.65rem] font-bold px-2 py-0.5 rounded-full bg-green-100 text-green-700">GOOD</span>
              </div>
              <div className="font-display text-3xl text-fs-g1">72<span className="text-sm text-muted-foreground">/100</span></div>
              <div className="mt-2 bg-fs-g6/50 rounded-full h-1.5">
                <motion.div initial={{ width: 0 }} animate={{ width: '72%' }} transition={{ duration: 0.8 }} className="h-1.5 rounded-full bg-emerald-500" />
              </div>
            </div>

            {/* Eco Score */}
            <div className="bg-card border border-border rounded-2xl p-4 shadow-sm">
              <div className="flex justify-between items-center mb-2">
                <span className="text-xs font-bold text-muted-foreground uppercase tracking-wide">{L.ecoTitle}</span>
                <span className="text-[0.65rem] font-bold px-2 py-0.5 rounded-full bg-green-100 text-green-700">{grade}</span>
              </div>
              <div className="font-display text-3xl text-fs-g1">{eco}<span className="text-sm text-muted-foreground">/100</span></div>
              <div className="mt-2 bg-fs-g6/50 rounded-full h-1.5">
                <motion.div initial={{ width: 0 }} animate={{ width: `${eco}%` }} transition={{ duration: 0.8 }} className="h-1.5 rounded-full bg-fs-g4" />
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      <div className="bg-card border-t border-border p-4 flex-shrink-0">
        <motion.button
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => navigate('/suggestions')}
          className="w-full bg-gradient-to-r from-fs-g3 to-fs-g2 text-white rounded-2xl py-4 text-base font-bold font-body flex items-center justify-center gap-2 transition-all"
        >
          💡 {L.suggestBtn}
        </motion.button>
      </div>
    </div>
  );
}
