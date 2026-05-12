import { sceneFromCode } from "../lib/weatherCodes";

type Props = {
  weatherCode: number;
  isDay: boolean;
};

export function SceneBackdrop({ weatherCode, isDay }: Props) {
  const scene = sceneFromCode(weatherCode, isDay);
  const night = !isDay;

  const gradient =
    scene === "clear" && !night
      ? "from-sky-300/40 via-cyan-600/25 to-indigo-950"
      : scene === "clear" && night
        ? "from-indigo-950 via-slate-950 to-slate-950"
        : scene === "rain"
          ? "from-slate-800/80 via-blue-950 to-slate-950"
          : scene === "snow"
            ? "from-slate-700/60 via-cyan-950 to-slate-950"
            : scene === "storm"
              ? "from-violet-950 via-slate-900 to-slate-950"
              : scene === "fog"
                ? "from-slate-600/40 via-slate-900 to-slate-950"
                : "from-slate-700/50 via-slate-900 to-slate-950";

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div
        className={`absolute inset-0 bg-gradient-to-br ${gradient} transition-[background] duration-700 ease-out`}
      />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(56,189,248,0.12),_transparent_55%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,_rgba(99,102,241,0.15),_transparent_50%)]" />
      <div
        className="absolute inset-0 opacity-[0.15] bg-grid-pattern bg-[length:48px_48px]"
        aria-hidden
      />
      <div className="absolute -left-32 top-20 h-72 w-72 rounded-full bg-sky-500/20 blur-[100px] animate-float" />
      <div className="absolute -right-24 bottom-10 h-80 w-80 rounded-full bg-indigo-600/15 blur-[110px] animate-float [animation-delay:1.5s]" />
    </div>
  );
}
