import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useFertiSmart } from '@/context/FertiSmartContext';
import { langOptions, type LangCode } from '@/lib/languages';

export default function LanguageSelect() {
  const { lang, setLang } = useFertiSmart();
  const [selected, setSelected] = useState<LangCode>(lang);
  const navigate = useNavigate();

  const handleSelect = (code: LangCode) => {
    setSelected(code);
    setLang(code);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 relative overflow-hidden bg-gradient-to-br from-fs-g1 via-fs-g2 to-[hsl(153,38%,22%)]">
      {/* Glow effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[20%] right-[20%] w-[400px] h-[400px] bg-fs-g4/15 rounded-full blur-[120px]" />
        <div className="absolute bottom-[20%] left-[10%] w-[300px] h-[300px] bg-fs-g5/10 rounded-full blur-[100px]" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative z-10 text-center max-w-[460px] w-full"
      >
        {/* Logo */}
        <motion.div
          initial={{ scale: 0.8 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: 'spring' }}
          className="w-20 h-20 bg-gradient-to-br from-fs-g4 to-fs-g5 rounded-3xl flex items-center justify-center text-4xl mx-auto mb-6 shadow-[0_8px_32px_rgba(82,183,136,0.35)]"
        >
          🌿
        </motion.div>

        <h1 className="font-display text-5xl text-white tracking-tight mb-1">FertiSmart</h1>
        <p className="text-sm text-white/50 mb-8 font-light tracking-widest">Smart Fertilizer Optimization System</p>

        <div className="text-[0.72rem] font-semibold tracking-[0.14em] uppercase text-fs-g5 mb-4">
          Choose Your Language · மொழியை தேர்ந்தெடுக்கவும்
        </div>

        <div className="grid grid-cols-2 gap-3 mb-3">
          {langOptions.slice(0, 4).map((l) => (
            <motion.button
              key={l.code}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => handleSelect(l.code)}
              className={`bg-white/[0.07] border-[1.5px] rounded-xl p-4 text-center text-white transition-all ${
                selected === l.code
                  ? 'border-fs-g4 bg-fs-g4/25 shadow-[0_6px_20px_rgba(82,183,136,0.25)]'
                  : 'border-white/15 hover:border-fs-g4 hover:bg-fs-g4/15'
              }`}
            >
              <span className="block text-xl font-semibold">{l.native}</span>
              <span className="text-xs text-white/50">{l.eng}</span>
            </motion.button>
          ))}
        </div>

        {langOptions.length > 4 && (
          <motion.button
            whileHover={{ y: -1 }}
            onClick={() => handleSelect(langOptions[4].code)}
            className={`w-full bg-white/[0.07] border-[1.5px] rounded-xl p-4 text-white flex items-center justify-center gap-3 mb-8 transition-all ${
              selected === langOptions[4].code
                ? 'border-fs-g4 bg-fs-g4/25'
                : 'border-white/15 hover:border-fs-g4 hover:bg-fs-g4/15'
            }`}
          >
            <span className="text-lg font-semibold">{langOptions[4].native}</span>
            <span className="text-xs text-white/50">{langOptions[4].eng}</span>
          </motion.button>
        )}

        <motion.button
          whileHover={{ y: -2, boxShadow: '0 8px 24px rgba(82,183,136,0.4)' }}
          whileTap={{ scale: 0.98 }}
          onClick={() => navigate('/input')}
          className="w-full bg-fs-g4 text-fs-g1 rounded-2xl py-4 px-8 text-base font-bold tracking-wide font-body transition-all"
        >
          Continue →
        </motion.button>
      </motion.div>
    </div>
  );
}
