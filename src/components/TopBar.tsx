import { useFertiSmart } from '@/context/FertiSmartContext';
import { LANG } from '@/lib/languages';
import { useNavigate } from 'react-router-dom';

interface TopBarProps {
  step: number;
}

export default function TopBar({ step }: TopBarProps) {
  const { lang } = useFertiSmart();
  const navigate = useNavigate();
  const L = LANG[lang];

  const dots = [1, 2, 3, 4];

  return (
    <div className="bg-fs-g1 flex items-center justify-between px-5 h-[58px] flex-shrink-0">
      <div className="flex items-center gap-2 font-display text-xl text-fs-g5">
        🌿 FertiSmart
      </div>
      <div className="flex gap-1.5 items-center">
        {dots.map((d) => (
          <div
            key={d}
            className={`h-2 rounded-full transition-all duration-300 ${
              d < step ? 'w-2 bg-fs-g5' :
              d === step ? 'w-5 bg-fs-g4 rounded' :
              'w-2 bg-white/20'
            }`}
          />
        ))}
      </div>
      <button
        onClick={() => navigate('/')}
        className="bg-fs-g4/15 border border-fs-g4/30 text-fs-g5 px-3.5 py-1 rounded-full text-sm font-semibold hover:bg-fs-g4/25 transition-all"
      >
        {L.langIndicator}
      </button>
    </div>
  );
}
