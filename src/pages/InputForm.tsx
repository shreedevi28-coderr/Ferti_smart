import { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useFertiSmart } from '@/context/FertiSmartContext';
import { LANG } from '@/lib/languages';
import { cropCategories, growthStages } from '@/lib/cropData';
import { cropNames, categoryNames, stageNames } from '@/lib/cropTranslations';
import { computeRecommendation, fetchWeatherData } from '@/lib/fertismart';
import TopBar from '@/components/TopBar';
import SensorTile from '@/components/SensorTile';
import MapPicker from '@/components/MapPicker';

export default function InputForm() {
  const {
    lang, sensors, crop, setCrop, stage, setStage, area, setArea,
    location, setLocation, setWeather, weather, setResult,
  } = useFertiSmart();
  const L = LANG[lang];
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [weatherLoading, setWeatherLoading] = useState(false);

  const handleMapClick = useCallback(async (lat: number, lng: number) => {
    setLocation({ lat, lng });
    setWeatherLoading(true);
    try {
      const w = await fetchWeatherData(lat, lng);
      setWeather(w);
    } catch { /* fallback */ }
    setWeatherLoading(false);
  }, [setLocation, setWeather]);

  const handleAnalyze = async () => {
    if (!crop || !stage || !area) {
      alert('Please fill in Crop Type, Growth Stage, and Field Area.');
      return;
    }
    setLoading(true);
    // Small delay for UX
    await new Promise(r => setTimeout(r, 1500));
    const result = computeRecommendation(crop, stage, parseFloat(area), sensors, weather || undefined);
    setResult(result);
    setLoading(false);
    navigate('/scores');
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <TopBar step={2} />

      {/* Loading overlay */}
      {loading && (
        <div className="fixed inset-0 bg-fs-g1/75 z-50 flex flex-col items-center justify-center gap-4">
          <div className="w-12 h-12 border-4 border-fs-g4/20 border-t-fs-g4 rounded-full animate-spin-slow" />
          <p className="text-white font-medium">Processing sensor data...</p>
        </div>
      )}

      <div className="flex-1 overflow-y-auto p-5 max-w-[600px] mx-auto w-full">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="font-display text-2xl text-fs-g1 mb-1">{L.p2title}</h1>
          <p className="text-sm text-muted-foreground mb-5">{L.p2sub}</p>

          {/* Sensor Section */}
          <div className="bg-card border border-border rounded-2xl p-5 mb-4 shadow-sm">
            <div className="flex items-center gap-2 text-xs font-bold tracking-widest uppercase text-fs-g3 mb-4 pb-3 border-b border-fs-g6">
              <span>📡</span> {L.sensorHead}
              {sensors.connected && (
                <span className="ml-auto text-fs-ok text-[0.65rem] font-bold">● ESP32 Connected</span>
              )}
              {!sensors.connected && (
                <span className="ml-auto text-fs-warn text-[0.65rem] font-bold">● Demo Mode</span>
              )}
            </div>
            <div className="grid grid-cols-3 gap-2.5">
              <SensorTile value={Math.round(sensors.N)} unit="kg/ha" label={L.lblN} live={sensors.connected} />
              <SensorTile value={Math.round(sensors.P)} unit="kg/ha" label={L.lblP} live={sensors.connected} />
              <SensorTile value={Math.round(sensors.K)} unit="kg/ha" label={L.lblK} live={sensors.connected} />
              <SensorTile value={Math.round(sensors.moisture)} unit="%" label={L.lblMoist} live={sensors.connected} />
              <SensorTile value={sensors.temperature.toFixed(1)} unit="°C" label={L.lblTemp} live={sensors.connected} />
              <SensorTile value={Math.round(sensors.humidity)} unit="%" label={L.lblHumid} live={sensors.connected} />
            </div>
          </div>

          {/* Location / Map Section */}
          <div className="bg-card border border-border rounded-2xl p-5 mb-4 shadow-sm">
            <div className="flex items-center gap-2 text-xs font-bold tracking-widest uppercase text-fs-g3 mb-4 pb-3 border-b border-fs-g6">
              <span>📍</span> {L.locationHead}
            </div>
            <p className="text-xs text-muted-foreground mb-3">{L.lblLocation}</p>
            <MapPicker position={location} onSelect={handleMapClick} />
            {location && (
              <div className="mt-3 text-xs text-muted-foreground">
                📌 {location.lat.toFixed(4)}°N, {location.lng.toFixed(4)}°E
              </div>
            )}
          </div>

          {/* Weather Section (auto from location) */}
          {(weather || weatherLoading) && (
            <div className="bg-card border border-border rounded-2xl p-5 mb-4 shadow-sm">
              <div className="flex items-center gap-2 text-xs font-bold tracking-widest uppercase text-fs-g3 mb-4 pb-3 border-b border-fs-g6">
                <span>🌤️</span> {L.weatherHead}
              </div>
              {weatherLoading ? (
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <div className="w-4 h-4 border-2 border-fs-g4/30 border-t-fs-g4 rounded-full animate-spin-slow" />
                  Fetching weather data...
                </div>
              ) : weather && (
                <div className="space-y-2">
                  <p className="text-sm font-medium text-fs-g2">📍 {weather.locationName}</p>
                  <div className="grid grid-cols-2 gap-2">
                    <div className="bg-fs-g6/40 rounded-lg p-3 text-center">
                      <div className="font-display text-xl text-fs-g1">{weather.temperature.toFixed(1)}°C</div>
                      <div className="text-[0.7rem] text-muted-foreground uppercase font-semibold">{L.lblTemp}</div>
                    </div>
                    <div className="bg-fs-g6/40 rounded-lg p-3 text-center">
                      <div className="font-display text-xl text-fs-g1">{weather.humidity}%</div>
                      <div className="text-[0.7rem] text-muted-foreground uppercase font-semibold">{L.lblHumid}</div>
                    </div>
                    <div className="bg-fs-g6/40 rounded-lg p-3 text-center">
                      <div className="font-display text-xl text-fs-g1">{weather.rainfall} mm</div>
                      <div className="text-[0.7rem] text-muted-foreground uppercase font-semibold">{L.lblRain} (week)</div>
                    </div>
                    <div className="bg-fs-g6/40 rounded-lg p-3 text-center">
                      <div className="font-display text-xl text-fs-g1">{weather.description}</div>
                      <div className="text-[0.7rem] text-muted-foreground uppercase font-semibold">{L.climateHead}</div>
                    </div>
                  </div>
                  <p className="text-xs text-fs-ok font-medium">✅ {L.autoWeather}</p>
                </div>
              )}
            </div>
          )}

          {/* Crop Section */}
          <div className="bg-card border border-border rounded-2xl p-5 mb-4 shadow-sm">
            <div className="flex items-center gap-2 text-xs font-bold tracking-widest uppercase text-fs-g3 mb-4 pb-3 border-b border-fs-g6">
              <span>🌾</span> {L.cropHead}
            </div>
            <div className="grid grid-cols-2 gap-3 mb-3">
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-fs-g3 uppercase tracking-wide">{L.lblCrop}</label>
                <select
                  value={crop}
                  onChange={(e) => setCrop(e.target.value)}
                  className="border-[1.5px] border-border rounded-lg px-3 py-2.5 text-sm font-body bg-card text-foreground outline-none focus:border-fs-g4 focus:ring-2 focus:ring-fs-g4/15 transition-all"
                >
                  <option value="">Select...</option>
                  {cropCategories.map((cat) => (
                    <optgroup key={cat.label} label={`${cat.emoji} ${categoryNames[cat.label]?.[lang] || cat.label}`}>
                      {Object.entries(cat.crops).map(([key, c]) => (
                        <option key={key} value={key}>
                          {c.emoji} {cropNames[key]?.[lang] || c.name}
                        </option>
                      ))}
                    </optgroup>
                  ))}
                </select>
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-fs-g3 uppercase tracking-wide">{L.lblStage}</label>
                <select
                  value={stage}
                  onChange={(e) => setStage(e.target.value)}
                  className="border-[1.5px] border-border rounded-lg px-3 py-2.5 text-sm font-body bg-card text-foreground outline-none focus:border-fs-g4 focus:ring-2 focus:ring-fs-g4/15 transition-all"
                >
                  <option value="">Select...</option>
                  {growthStages.map((s) => (
                    <option key={s.value} value={s.value}>{s.emoji} {stageNames[s.value]?.[lang] || s.label}</option>
                  ))}
                </select>
              </div>
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-fs-g3 uppercase tracking-wide">{L.lblArea}</label>
              <input
                type="number"
                value={area}
                onChange={(e) => setArea(e.target.value)}
                placeholder="e.g. 2.5"
                min="0.1"
                step="0.1"
                className="border-[1.5px] border-border rounded-lg px-3 py-2.5 text-sm font-body bg-card text-foreground outline-none focus:border-fs-g4 focus:ring-2 focus:ring-fs-g4/15 transition-all"
              />
            </div>
          </div>
        </motion.div>
      </div>

      {/* Bottom Action */}
      <div className="bg-card border-t border-border p-4 flex-shrink-0">
        <motion.button
          whileHover={{ y: -2, boxShadow: '0 8px 24px rgba(45,106,79,0.35)' }}
          whileTap={{ scale: 0.98 }}
          onClick={handleAnalyze}
          className="w-full bg-gradient-to-r from-fs-g3 to-fs-g2 text-white rounded-2xl py-4 text-base font-bold font-body flex items-center justify-center gap-2 transition-all"
        >
          ⚡ {L.analyzeBtn}
        </motion.button>
      </div>
    </div>
  );
}
