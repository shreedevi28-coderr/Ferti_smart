import React, { createContext, useContext, useState, useCallback, useEffect, useRef } from 'react';
import type { LangCode } from '@/lib/languages';
import type { SensorData, WeatherData, RecommendationResult } from '@/lib/fertismart';
import { defaultSensorData, fetchSensorData } from '@/lib/fertismart';

interface FertiSmartState {
  lang: LangCode;
  setLang: (l: LangCode) => void;
  sensors: SensorData;
  weather: WeatherData | null;
  setWeather: (w: WeatherData) => void;
  location: { lat: number; lng: number } | null;
  setLocation: (loc: { lat: number; lng: number }) => void;
  crop: string;
  setCrop: (c: string) => void;
  stage: string;
  setStage: (s: string) => void;
  area: string;
  setArea: (a: string) => void;
  result: RecommendationResult | null;
  setResult: (r: RecommendationResult) => void;
}

const FertiSmartContext = createContext<FertiSmartState | null>(null);

export function FertiSmartProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<LangCode>('en');
  const [sensors, setSensors] = useState<SensorData>(defaultSensorData);
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [location, setLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [crop, setCrop] = useState('');
  const [stage, setStage] = useState('');
  const [area, setArea] = useState('');
  const [result, setResult] = useState<RecommendationResult | null>(null);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const loadSensors = useCallback(async () => {
    const data = await fetchSensorData();
    setSensors(data);
  }, []);

  useEffect(() => {
    loadSensors();
    intervalRef.current = setInterval(loadSensors, 15000);
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, [loadSensors]);

  return (
    <FertiSmartContext.Provider value={{
      lang, setLang, sensors, weather, setWeather,
      location, setLocation, crop, setCrop, stage, setStage,
      area, setArea, result, setResult,
    }}>
      {children}
    </FertiSmartContext.Provider>
  );
}

export function useFertiSmart() {
  const ctx = useContext(FertiSmartContext);
  if (!ctx) throw new Error('useFertiSmart must be used within FertiSmartProvider');
  return ctx;
}
