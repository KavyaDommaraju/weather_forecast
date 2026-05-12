import { useId } from "react";

type IconKind =
  | "sun"
  | "moon"
  | "cloud"
  | "rain"
  | "snow"
  | "storm"
  | "fog"
  | "partly";

const cls = "drop-shadow-[0_0_24px_rgba(56,189,248,0.35)]";

export function WeatherGlyph({
  kind,
  className = "",
}: {
  kind: IconKind;
  className?: string;
}) {
  const gid = useId().replace(/:/g, "");
  const common = `${cls} ${className}`;
  switch (kind) {
    case "sun": {
      const core = `${gid}-sun-core`;
      const rays = `${gid}-sun-rays`;
      return (
        <svg viewBox="0 0 64 64" className={common} aria-hidden>
          <defs>
            <linearGradient id={core} x1="18" y1="18" x2="46" y2="46">
              <stop stopColor="#fde68a" />
              <stop offset="1" stopColor="#f59e0b" />
            </linearGradient>
            <linearGradient id={rays} x1="32" y1="8" x2="32" y2="18">
              <stop stopColor="#fcd34d" />
              <stop offset="1" stopColor="#fbbf24" />
            </linearGradient>
          </defs>
          <circle cx="32" cy="32" r="14" fill={`url(#${core})`} />
          <g stroke={`url(#${rays})`} strokeWidth="3" strokeLinecap="round">
            {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
              <line
                key={a}
                x1="32"
                y1="8"
                x2="32"
                y2="14"
                transform={`rotate(${a} 32 32)`}
              />
            ))}
          </g>
        </svg>
      );
    }
    case "moon": {
      const mf = `${gid}-moon-fill`;
      return (
        <svg viewBox="0 0 64 64" className={common} aria-hidden>
          <defs>
            <linearGradient id={mf} x1="12" y1="12" x2="52" y2="52">
              <stop stopColor="#e0e7ff" />
              <stop offset="1" stopColor="#818cf8" />
            </linearGradient>
          </defs>
          <path
            fill={`url(#${mf})`}
            d="M46 12c8 10 10 24 2 36-9 14-27 18-41 9 14 2 28-5 35-17 7-12 7-27 4-28z"
          />
        </svg>
      );
    }
    case "partly": {
      const ps = `${gid}-p-sun`;
      const pc = `${gid}-p-cloud`;
      return (
        <svg viewBox="0 0 64 64" className={common} aria-hidden>
          <defs>
            <linearGradient id={ps} x1="8" y1="8" x2="36" y2="36">
              <stop stopColor="#fde68a" />
              <stop offset="1" stopColor="#f59e0b" />
            </linearGradient>
            <linearGradient id={pc} x1="20" y1="28" x2="56" y2="52">
              <stop stopColor="#f8fafc" />
              <stop offset="1" stopColor="#94a3b8" />
            </linearGradient>
          </defs>
          <circle cx="22" cy="22" r="12" fill={`url(#${ps})`} />
          <path
            fill={`url(#${pc})`}
            d="M48 38c4 0 8 3 8 8s-4 8-9 8H28c-7 0-12-5-12-11 0-6 5-10 11-11 1-7 7-12 14-12 8 0 14 6 15 13 1 0 2 1 2 3z"
          />
        </svg>
      );
    }
    case "cloud": {
      const cf = `${gid}-cloud-fill`;
      return (
        <svg viewBox="0 0 64 64" className={common} aria-hidden>
          <defs>
            <linearGradient id={cf} x1="8" y1="24" x2="56" y2="48">
              <stop stopColor="#f1f5f9" />
              <stop offset="1" stopColor="#64748b" />
            </linearGradient>
          </defs>
          <path
            fill={`url(#${cf})`}
            d="M46 36c6 0 11 4 11 10 0 6-5 11-12 11H18c-9 0-16-7-16-15 0-8 7-14 15-14 2-10 11-17 21-17 11 0 20 8 21 18 1 0 3 2 3 5 0 3-2 5-5 5h-7z"
          />
        </svg>
      );
    }
    case "rain": {
      const rc = `${gid}-r-cloud`;
      const rd = `${gid}-r-drop`;
      return (
        <svg viewBox="0 0 64 64" className={common} aria-hidden>
          <defs>
            <linearGradient id={rc} x1="10" y1="20" x2="54" y2="44">
              <stop stopColor="#cbd5e1" />
              <stop offset="1" stopColor="#475569" />
            </linearGradient>
            <linearGradient id={rd} x1="22" y1="44" x2="28" y2="56">
              <stop stopColor="#38bdf8" />
              <stop offset="1" stopColor="#0284c7" />
            </linearGradient>
          </defs>
          <path
            fill={`url(#${rc})`}
            d="M44 28c5 0 9 4 9 9 0 5-4 9-9 9H20c-8 0-14-6-14-13 0-7 6-12 13-12 1-8 8-14 17-14 9 0 16 6 17 14 1 0 2 1 2 3 0 2-2 4-4 4h-7z"
          />
          {[18, 28, 38].map((x, i) => (
            <path
              key={i}
              fill={`url(#${rd})`}
              d={`M${x} 42 L${x + 4} 54 L${x - 2} 54 Z`}
              opacity={0.85}
            />
          ))}
        </svg>
      );
    }
    case "snow": {
      const sc = `${gid}-s-cloud`;
      return (
        <svg viewBox="0 0 64 64" className={common} aria-hidden>
          <defs>
            <linearGradient id={sc} x1="12" y1="22" x2="52" y2="46">
              <stop stopColor="#e2e8f0" />
              <stop offset="1" stopColor="#64748b" />
            </linearGradient>
          </defs>
          <path
            fill={`url(#${sc})`}
            d="M42 30c5 0 9 4 9 9s-4 9-10 9H22c-7 0-13-5-13-11 0-6 5-10 11-11 1-7 7-12 15-12 8 0 14 5 15 11 1 0 2 1 2 3z"
          />
          {[
            [22, 48],
            [32, 54],
            [42, 48],
          ].map(([x, y], i) => (
            <g key={i} stroke="#e0f2fe" strokeWidth="2" opacity={0.95}>
              <line x1={x - 4} y1={y} x2={x + 4} y2={y} />
              <line x1={x} y1={y - 4} x2={x} y2={y + 4} />
              <line x1={x - 3} y1={y - 3} x2={x + 3} y2={y + 3} />
              <line x1={x - 3} y1={y + 3} x2={x + 3} y2={y - 3} />
            </g>
          ))}
        </svg>
      );
    }
    case "storm": {
      const st = `${gid}-st-cloud`;
      return (
        <svg viewBox="0 0 64 64" className={common} aria-hidden>
          <defs>
            <linearGradient id={st} x1="8" y1="18" x2="56" y2="42">
              <stop stopColor="#94a3b8" />
              <stop offset="1" stopColor="#334155" />
            </linearGradient>
          </defs>
          <path
            fill={`url(#${st})`}
            d="M46 30c6 0 10 5 10 10 0 6-5 10-11 10H22c-9 0-15-6-15-13 0-7 6-12 14-12 2-9 10-15 19-15 10 0 18 7 19 16 1 0 3 2 3 5 0 3-2 5-5 5h-7z"
          />
          <path fill="#fbbf24" d="M28 44 L34 56 L30 56 L34 64 L22 50 L28 50 Z" />
        </svg>
      );
    }
    case "fog":
      return (
        <svg viewBox="0 0 64 64" className={common} aria-hidden>
          {[36, 44, 52].map((y, i) => (
            <rect
              key={i}
              x={10 + i * 4}
              y={y}
              width={44 - i * 6}
              height={4}
              rx={2}
              fill="#cbd5e1"
              opacity={0.7 - i * 0.15}
            />
          ))}
          <circle cx="28" cy="26" r="10" fill="#94a3b8" opacity={0.5} />
          <circle cx="40" cy="24" r="12" fill="#64748b" opacity={0.55} />
        </svg>
      );
    default:
      return null;
  }
}
