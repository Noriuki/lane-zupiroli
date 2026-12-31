import {
  Cloud,
  CloudDrizzle,
  CloudFog,
  CloudLightning,
  CloudMoon,
  CloudRain,
  CloudSnow,
  CloudSun,
  Moon,
  Sun,
  type LucideIcon,
} from "lucide-react";
import type { IPlace } from "@/services/weather";
import Card from "./card";
import { formatLocalClock } from "./format-local-clock";
import LocalClock from "./local-clock";

// Códigos WMO usados pela Open-Meteo.
function describe(code: number, isDay: boolean): { label: string; icon: LucideIcon } {
  if (code === 0) return { label: "céu limpo", icon: isDay ? Sun : Moon };
  if (code <= 2) return { label: "poucas nuvens", icon: isDay ? CloudSun : CloudMoon };
  if (code === 3) return { label: "nublado", icon: Cloud };
  if (code <= 48) return { label: "neblina", icon: CloudFog };
  if (code <= 57) return { label: "garoa", icon: CloudDrizzle };
  if (code <= 67 || (code >= 80 && code <= 82)) return { label: "chuva", icon: CloudRain };
  if (code <= 86) return { label: "neve", icon: CloudSnow };
  return { label: "tempestade", icon: CloudLightning };
}

export default function PlaceCard({ location, place }: { location: string | null; place: IPlace }) {
  const weather = place.weather ? { ...place.weather, ...describe(place.weather.code, place.weather.isDay) } : null;
  const WeatherIcon = weather?.icon;

  return (
    <Card index={2} tone="cyan" className="flex flex-col justify-between gap-8 p-5 md:p-6">
      <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
        <p className="font-semibold leading-tight">{location ?? "Brasil"}</p>
        {weather && WeatherIcon ? (
          <div className="md:text-right">
            <p className="flex items-center gap-2 md:justify-end">
              <WeatherIcon aria-hidden="true" strokeWidth={1.75} className="weather-icon h-6 w-6 text-tone-cyan" />
              <span className="text-2xl font-semibold leading-none tabular-nums">{weather.temperature}°</span>
            </p>
            <p className="mt-1 text-sm first-letter:uppercase text-muted">{weather.label}</p>
          </div>
        ) : null}
      </div>
      <LocalClock timeZone={place.timeZone} initial={formatLocalClock(place.timeZone)} />
    </Card>
  );
}
