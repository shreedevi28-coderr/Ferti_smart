import { useRef, useEffect, useCallback } from 'react';

interface MapPickerProps {
  position: { lat: number; lng: number } | null;
  onSelect: (lat: number, lng: number) => void;
}

export default function MapPicker({ position, onSelect }: MapPickerProps) {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Use browser geolocation as default
  const handleUseMyLocation = useCallback(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => onSelect(pos.coords.latitude, pos.coords.longitude),
        () => { /* user denied, use default */ }
      );
    }
  }, [onSelect]);

  const lat = position?.lat ?? 11.0168;
  const lng = position?.lng ?? 76.9558;
  const zoom = position ? 12 : 6;

  // OpenStreetMap embed URL
  const mapUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${lng - 2}%2C${lat - 2}%2C${lng + 2}%2C${lat + 2}&layer=mapnik&marker=${lat}%2C${lng}`;

  return (
    <div className="space-y-3">
      <div
        ref={containerRef}
        className="w-full h-[200px] rounded-xl overflow-hidden border border-border shadow-sm relative"
      >
        <iframe
          ref={iframeRef}
          src={mapUrl}
          className="w-full h-full border-0"
          title="Field Location Map"
          loading="lazy"
        />
        {position && (
          <div className="absolute bottom-2 left-2 bg-card/90 backdrop-blur-sm px-2 py-1 rounded-lg text-xs font-medium text-fs-g2 shadow">
            📌 {lat.toFixed(4)}°N, {lng.toFixed(4)}°E
          </div>
        )}
      </div>

      {/* Manual coordinate inputs + GPS button */}
      <div className="flex gap-2">
        <button
          type="button"
          onClick={handleUseMyLocation}
          className="flex-1 bg-fs-g4/10 border border-fs-g4/30 text-fs-g3 rounded-lg py-2.5 text-sm font-semibold hover:bg-fs-g4/20 transition-all flex items-center justify-center gap-2"
        >
          📍 Use My Location (GPS)
        </button>
      </div>
      <div className="grid grid-cols-2 gap-2">
        <div className="flex flex-col gap-1">
          <label className="text-[0.7rem] font-semibold text-fs-g3 uppercase tracking-wide">Latitude</label>
          <input
            type="number"
            step="0.0001"
            value={position?.lat ?? ''}
            onChange={(e) => {
              const newLat = parseFloat(e.target.value);
              if (!isNaN(newLat)) onSelect(newLat, position?.lng ?? 76.9558);
            }}
            placeholder="e.g. 11.0168"
            className="border-[1.5px] border-border rounded-lg px-3 py-2 text-sm font-body bg-card text-foreground outline-none focus:border-fs-g4 focus:ring-2 focus:ring-fs-g4/15 transition-all"
          />
        </div>
        <div className="flex flex-col gap-1">
          <label className="text-[0.7rem] font-semibold text-fs-g3 uppercase tracking-wide">Longitude</label>
          <input
            type="number"
            step="0.0001"
            value={position?.lng ?? ''}
            onChange={(e) => {
              const newLng = parseFloat(e.target.value);
              if (!isNaN(newLng)) onSelect(position?.lat ?? 11.0168, newLng);
            }}
            placeholder="e.g. 76.9558"
            className="border-[1.5px] border-border rounded-lg px-3 py-2 text-sm font-body bg-card text-foreground outline-none focus:border-fs-g4 focus:ring-2 focus:ring-fs-g4/15 transition-all"
          />
        </div>
      </div>
    </div>
  );
}
