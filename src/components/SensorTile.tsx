interface SensorTileProps {
  value: number | string;
  unit: string;
  label: string;
  live?: boolean;
}

export default function SensorTile({ value, unit, label, live = true }: SensorTileProps) {
  return (
    <div className="bg-gradient-to-br from-fs-g6/60 to-fs-g6/30 border border-border rounded-xl p-3 text-center relative">
      {live && (
        <div className="absolute top-1.5 right-1.5 bg-green-100 text-green-700 text-[0.6rem] font-bold px-1.5 py-0.5 rounded-md uppercase tracking-wide flex items-center gap-1">
          <div className="w-1.5 h-1.5 rounded-full bg-green-700 animate-blink" />
          LIVE
        </div>
      )}
      <div className="font-display text-2xl text-fs-g1 leading-none">{value}</div>
      <div className="text-xs text-muted-foreground">{unit}</div>
      <div className="text-[0.72rem] font-semibold text-fs-g3 mt-1 uppercase tracking-wide">{label}</div>
    </div>
  );
}
