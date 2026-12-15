export interface IPlace {
  timeZone: string;
  weather: { temperature: number; code: number; isDay: boolean } | null;
}

const FALLBACK_TIME_ZONE = "America/Sao_Paulo";

// Open-Meteo: gratuito e sem chave. Se falhar, o card mostra só a hora, no fuso padrão.
export async function getPlace(location: string | null): Promise<IPlace> {
  // "Sorocaba-SP" vira "Sorocaba", que é o que a busca entende.
  const city = location?.split(/[-,/]/)[0].trim();
  if (!city) return { timeZone: FALLBACK_TIME_ZONE, weather: null };

  try {
    const geoParams = new URLSearchParams({ name: city, count: "1", language: "pt" });
    const geoRes = await fetch(`https://geocoding-api.open-meteo.com/v1/search?${geoParams}`, {
      next: { revalidate: 86400 },
    });
    if (!geoRes.ok) return { timeZone: FALLBACK_TIME_ZONE, weather: null };

    const [match] = (await geoRes.json()).results ?? [];
    if (!match) return { timeZone: FALLBACK_TIME_ZONE, weather: null };

    const timeZone: string = match.timezone ?? FALLBACK_TIME_ZONE;
    const params = new URLSearchParams({
      latitude: String(match.latitude),
      longitude: String(match.longitude),
      current: "temperature_2m,weather_code,is_day",
      timezone: "auto",
    });
    const res = await fetch(`https://api.open-meteo.com/v1/forecast?${params}`, { next: { revalidate: 1800 } });
    if (!res.ok) return { timeZone, weather: null };

    const { current } = await res.json();
    return {
      timeZone,
      weather: {
        temperature: Math.round(current.temperature_2m),
        code: current.weather_code,
        isDay: current.is_day === 1,
      },
    };
  } catch {
    return { timeZone: FALLBACK_TIME_ZONE, weather: null };
  }
}
