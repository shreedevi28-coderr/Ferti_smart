import { cropData, stageMult, type CropInfo } from './cropData';

export interface SensorData {
  N: number;
  P: number;
  K: number;
  moisture: number;
  temperature: number;
  humidity: number;
  connected: boolean;
}

export interface WeatherData {
  temperature: number;
  humidity: number;
  rainfall: number;
  windSpeed: number;
  description: string;
  season: string;
  locationName: string;
}

export interface RecommendationResult {
  overall: number;
  grade: string;
  eco: number;
  nDef: number;
  pDef: number;
  kDef: number;
  dose: number;
  totalDose: number;
  cost: number;
  fertName: string;
  fertDesc: string;
  warnings: { type: 'danger' | 'warn' | 'ok'; icon: string; text: string }[];
  tips: string[];
  timingText: string;
}

const THINGSPEAK_CHANNEL_ID = '3293600';
const THINGSPEAK_READ_KEY = '5YIVVRBV9YFPD4BD';

export const defaultSensorData: SensorData = {
  N: 42, P: 28, K: 65, moisture: 65, temperature: 28, humidity: 72, connected: false,
};

export async function fetchSensorData(): Promise<SensorData> {
  try {
    const url = `https://api.thingspeak.com/channels/${THINGSPEAK_CHANNEL_ID}/feeds/last.json?api_key=${THINGSPEAK_READ_KEY}`;
    const res = await fetch(url);
    const data = await res.json();
    return {
      N: parseFloat(data.field1) || 0,
      P: parseFloat(data.field2) || 0,
      K: parseFloat(data.field3) || 0,
      moisture: parseFloat(data.field4) || 0,
      temperature: parseFloat(data.field5) || 0,
      humidity: parseFloat(data.field6) || 0,
      connected: true,
    };
  } catch {
    return defaultSensorData;
  }
}

export async function fetchWeatherData(lat: number, lng: number): Promise<WeatherData> {
  try {
    // Open-Meteo free API – no key needed
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lng}&current=temperature_2m,relative_humidity_2m,rain,wind_speed_10m,weather_code&daily=precipitation_sum&timezone=auto&forecast_days=7`;
    const res = await fetch(url);
    const data = await res.json();

    const current = data.current;
    const weeklyRain = (data.daily?.precipitation_sum as number[])?.reduce((a: number, b: number) => a + b, 0) || 0;

    const temp = current.temperature_2m || 28;
    let season = 'summer';
    const month = new Date().getMonth() + 1;
    if (month >= 6 && month <= 9) season = 'monsoon';
    else if (month >= 10 && month <= 11) season = 'postmonsoon';
    else if (month >= 12 || month <= 2) season = 'winter';

    const weatherCode = current.weather_code || 0;
    let description = 'Clear';
    if (weatherCode >= 61) description = 'Rainy';
    else if (weatherCode >= 51) description = 'Drizzle';
    else if (weatherCode >= 3) description = 'Cloudy';
    else if (weatherCode >= 1) description = 'Partly Cloudy';

    // Reverse geocode for location name
    let locationName = `${lat.toFixed(2)}°N, ${lng.toFixed(2)}°E`;
    try {
      const geoRes = await fetch(`https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lng}&format=json&zoom=10`);
      const geoData = await geoRes.json();
      const parts = [];
      if (geoData.address?.village || geoData.address?.town || geoData.address?.city) {
        parts.push(geoData.address.village || geoData.address.town || geoData.address.city);
      }
      if (geoData.address?.state) parts.push(geoData.address.state);
      if (parts.length > 0) locationName = parts.join(', ');
    } catch { /* use coords */ }

    return {
      temperature: temp,
      humidity: current.relative_humidity_2m || 60,
      rainfall: Math.round(weeklyRain),
      windSpeed: current.wind_speed_10m || 0,
      description,
      season,
      locationName,
    };
  } catch {
    return {
      temperature: 28,
      humidity: 65,
      rainfall: 0,
      windSpeed: 8,
      description: 'Unknown',
      season: 'summer',
      locationName: 'Unknown',
    };
  }
}

export function computeRecommendation(
  crop: string,
  stage: string,
  area: number,
  sensors: SensorData,
  weather?: WeatherData
): RecommendationResult {
  const cd: CropInfo = cropData[crop] || cropData.rice;
  const mult = stageMult[stage] || 1.0;

  const N = sensors.N || 42;
  const P = sensors.P || 28;
  const K = sensors.K || 65;
  const moisture = sensors.moisture || 65;
  const ph = 6.8;

  const nDef = Math.max(0, cd.N - N);
  const pDef = Math.max(0, cd.P - P);
  const kDef = Math.max(0, cd.K - K);
  const dose = Math.max(50, Math.min((nDef + pDef + kDef) * 0.75 * mult, 200));
  const totalDose = Math.round(dose * area);
  const cost = Math.round(dose * area * cd.price);

  let eco = cd.eco;
  if (ph < 5.5 || ph > 7.5) eco -= 8;
  if (moisture > 80) eco -= 5;
  eco = Math.max(40, Math.min(eco, 100));

  const overall = Math.round((eco + (K > 50 ? 80 : 50) + (moisture > 40 && moisture < 80 ? 85 : 60)) / 3);
  const grade = overall >= 85 ? 'A' : overall >= 75 ? 'B+' : overall >= 65 ? 'B' : overall >= 55 ? 'C+' : 'C';

  const cropName = crop.charAt(0).toUpperCase() + crop.slice(1);
  const fertDesc = `Balanced nutrition · ${cropName} · ${stage} stage`;

  const warnings: RecommendationResult['warnings'] = [];
  if (nDef > 20) {
    warnings.push({ type: 'danger', icon: '🔴', text: `Nitrogen critically low (${Math.round(N)} kg/ha). Add urea supplement within 72 hours.` });
  }
  if (pDef > 15) {
    warnings.push({ type: 'warn', icon: '🟡', text: `Phosphorus is medium (${Math.round(P)} kg/ha) — consider DAP top-up at next cycle.` });
  } else {
    warnings.push({ type: 'ok', icon: '🟢', text: 'Phosphorus levels are adequate. No additional action needed.' });
  }
  if (kDef <= 5) {
    warnings.push({ type: 'ok', icon: '🟢', text: 'Potassium and pH are optimal. No additional action needed.' });
  }

  const tips = [
    'Split fertilizer into 2–3 doses instead of one large dose to reduce runoff.',
    'Use neem-coated urea to slow nitrogen release and reduce soil acidification.',
    'Avoid applying within 3 meters of water bodies to prevent chemical runoff.',
  ];

  const seasonText = weather?.season || 'summer';
  let timingText = 'Apply early morning (6–8 AM).';
  if (seasonText === 'monsoon') {
    timingText += ' Monsoon season — wait for a dry window of 48 hours after rain.';
  } else if (seasonText === 'winter') {
    timingText += ' Winter — apply during warm hours for better absorption.';
  }
  if (weather && weather.rainfall > 50) {
    timingText += ` Recent weekly rainfall: ${weather.rainfall}mm. Delay application if rain is expected.`;
  }

  return { overall, grade, eco, nDef, pDef, kDef, dose, totalDose, cost, fertName: cd.fert, fertDesc, warnings, tips, timingText };
}
