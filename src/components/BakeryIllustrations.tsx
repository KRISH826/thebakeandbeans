import React from "react";

interface IllustrationProps {
  className?: string;
  tone?: "light" | "dark";
}

/** Layered strawberry glaze cake slice — echoes the official logo */
export function StrawberryCakeSliceSvg({
  className = "w-24 h-24",
  tone = "light",
}: IllustrationProps) {
  const stroke = tone === "dark" ? "#F0A3B8" : "#43332C";
  const sponge = tone === "dark" ? "rgba(251,248,243,0.08)" : "#FCEBC2";
  const glaze = tone === "dark" ? "rgba(240,163,184,0.28)" : "#F49AB3";
  const berry = tone === "dark" ? "rgba(240,163,184,0.5)" : "#DE4C5B";
  const leaf = tone === "dark" ? "rgba(240,163,184,0.4)" : "#3C7E4A";

  return (
    <svg viewBox="0 0 120 120" fill="none" aria-hidden="true" className={className}>
      {/* Plate */}
      <ellipse cx="60" cy="96" rx="48" ry="12" fill={tone === "dark" ? "rgba(251,248,243,0.05)" : "#E8EFF2"} stroke={stroke} strokeWidth="2.2" />
      {/* Cake body */}
      <path d="M22 60L62 42L98 58V86C98 86 68 98 22 86V60Z" fill={sponge} stroke={stroke} strokeWidth="2.4" strokeLinejoin="round" />
      {/* Layer cream line */}
      <path d="M22 73C48 80 76 79 98 72" stroke={glaze} strokeWidth="3.5" strokeLinecap="round" />
      {/* Glaze top & drips */}
      <path d="M21 59L62 41L99 57C99 63 93 66 90 61C87 72 79 73 76 62C71 67 65 78 60 66C55 72 48 68 44 63C39 74 31 74 28 63C24 66 20 63 21 59Z" fill={glaze} stroke={stroke} strokeWidth="2.2" strokeLinejoin="round" />
      {/* Strawberry on top */}
      <path d="M51 44C45 35 49 24 60 24C71 24 75 35 69 44C65 49 55 49 51 44Z" fill={berry} stroke={stroke} strokeWidth="2" />
      {/* Seeds */}
      <circle cx="56" cy="34" r="1.1" fill={tone === "dark" ? "#1A120F" : "#FFF6DD"} />
      <circle cx="64" cy="34" r="1.1" fill={tone === "dark" ? "#1A120F" : "#FFF6DD"} />
      <circle cx="60" cy="40" r="1.1" fill={tone === "dark" ? "#1A120F" : "#FFF6DD"} />
      {/* Berry leaves */}
      <path d="M60 24L53 16L59 20L60 12L63 20L69 16L62 24" fill={leaf} stroke={stroke} strokeWidth="1.6" strokeLinejoin="round" />
    </svg>
  );
}

/** Swirled frosted cupcake with pleated liner & berry */
export function CupcakeSvg({
  className = "w-20 h-20",
  tone = "light",
}: IllustrationProps) {
  const stroke = tone === "dark" ? "#F0A3B8" : "#43332C";
  const liner = tone === "dark" ? "rgba(251,248,243,0.08)" : "#F4E2BE";
  const frosting = tone === "dark" ? "rgba(240,163,184,0.25)" : "#FAD1DC";
  const cherry = tone === "dark" ? "rgba(240,163,184,0.6)" : "#DC3E4E";

  return (
    <svg viewBox="0 0 110 110" fill="none" aria-hidden="true" className={className}>
      {/* Liner */}
      <path d="M28 60H82L74 96H36L28 60Z" fill={liner} stroke={stroke} strokeWidth="2.3" strokeLinejoin="round" />
      <path d="M41 61L45 95M55 61V95M69 61L65 95" stroke={stroke} strokeWidth="1.6" strokeLinecap="round" opacity="0.55" />
      {/* Frosting swirls */}
      <path d="M24 60C20 51 28 45 35 45C33 34 44 26 55 26C66 26 77 34 75 45C82 45 90 51 86 60C74 64 36 64 24 60Z" fill={frosting} stroke={stroke} strokeWidth="2.3" strokeLinejoin="round" />
      <path d="M36 47C48 52 64 52 74 47" stroke={stroke} strokeWidth="1.7" strokeLinecap="round" opacity="0.55" />
      {/* Tiny sprinkles */}
      <path d="M44 38L47 36M63 39L66 42M54 55L58 55" stroke={cherry} strokeWidth="2.2" strokeLinecap="round" />
      {/* Cherry / Berry top */}
      <circle cx="55" cy="21" r="7.5" fill={cherry} stroke={stroke} strokeWidth="2" />
      <path d="M57 14C60 8 66 7 69 9" stroke={stroke} strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

/** Flaky golden laminated croissant illustration */
export function CroissantSvg({
  className = "w-24 h-16",
  tone = "light",
}: IllustrationProps) {
  const stroke = tone === "dark" ? "#F0A3B8" : "#43332C";
  const fill = tone === "dark" ? "rgba(251,248,243,0.08)" : "#F2CE8A";
  const shade = tone === "dark" ? "rgba(240,163,184,0.22)" : "#E2B263";

  return (
    <svg viewBox="0 0 140 84" fill="none" aria-hidden="true" className={className}>
      <path
        d="M14 60C18 35 41 18 70 18C99 18 122 35 126 60C114 64 103 60 98 51C91 41 81 36 70 36C59 36 49 41 42 51C37 60 26 64 14 60Z"
        fill={fill}
        stroke={stroke}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <path d="M48 21C44 30 43 41 45 49" stroke={shade} strokeWidth="4" strokeLinecap="round" />
      <path d="M92 21C96 30 97 41 95 49" stroke={shade} strokeWidth="4" strokeLinecap="round" />
      <path d="M48 21C44 30 43 41 45 49M70 18V36M92 21C96 30 97 41 95 49M28 38C28 45 27 52 29 59M112 38C112 45 113 52 111 59" stroke={stroke} strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

/** Plump strawberry with leafy crown */
export function StrawberrySvg({
  className = "w-16 h-16",
  tone = "light",
}: IllustrationProps) {
  const stroke = tone === "dark" ? "#F0A3B8" : "#43332C";
  const body = tone === "dark" ? "rgba(240,163,184,0.3)" : "#ED5160";
  const leaf = tone === "dark" ? "rgba(251,248,243,0.16)" : "#3C7E4A";

  return (
    <svg viewBox="0 0 80 90" fill="none" aria-hidden="true" className={className}>
      <path
        d="M17 39C14 23 26 16 40 18C54 16 66 23 63 39C59 58 49 77 40 77C31 77 21 58 17 39Z"
        fill={body}
        stroke={stroke}
        strokeWidth="2.3"
      />
      <path d="M40 18L26 10L34 22L21 23L35 28L40 20L45 28L59 23L46 22L54 10L40 18Z" fill={leaf} stroke={stroke} strokeWidth="1.9" strokeLinejoin="round" />
      <circle cx="31" cy="40" r="1.4" fill={tone === "dark" ? "#1A120F" : "#FFF6DD"} />
      <circle cx="48" cy="40" r="1.4" fill={tone === "dark" ? "#1A120F" : "#FFF6DD"} />
      <circle cx="40" cy="49" r="1.4" fill={tone === "dark" ? "#1A120F" : "#FFF6DD"} />
      <circle cx="33" cy="58" r="1.4" fill={tone === "dark" ? "#1A120F" : "#FFF6DD"} />
      <circle cx="47" cy="58" r="1.4" fill={tone === "dark" ? "#1A120F" : "#FFF6DD"} />
    </svg>
  );
}

/** Artisan balloon pastry whisk */
export function WhiskSvg({
  className = "w-16 h-24",
  tone = "light",
}: IllustrationProps) {
  const stroke = tone === "dark" ? "#F0A3B8" : "#5D463B";
  const handle = tone === "dark" ? "rgba(251,248,243,0.12)" : "#F2DFB8";

  return (
    <svg viewBox="0 0 64 112" fill="none" aria-hidden="true" className={className}>
      <rect x="26" y="64" width="12" height="38" rx="6" fill={handle} stroke={stroke} strokeWidth="2.2" />
      <circle cx="32" cy="95" r="2" fill={stroke} />
      <path d="M29 64C18 46 14 26 22 14C28 6 36 6 42 14C50 26 46 46 35 64" stroke={stroke} strokeWidth="2.2" strokeLinecap="round" />
      <path d="M31 64C23 45 22 25 27 13C30 8 34 8 37 13C42 25 41 45 33 64" stroke={stroke} strokeWidth="1.9" strokeLinecap="round" />
      <path d="M32 64V10" stroke={stroke} strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

/** Classic wooden rolling pin illustration */
export function RollingPinSvg({
  className = "w-28 h-12",
  tone = "light",
}: IllustrationProps) {
  const stroke = tone === "dark" ? "#F0A3B8" : "#43332C";
  const wood = tone === "dark" ? "rgba(251,248,243,0.08)" : "#F3DEC0";
  const knob = tone === "dark" ? "rgba(240,163,184,0.22)" : "#E9C897";

  return (
    <svg viewBox="0 0 160 52" fill="none" aria-hidden="true" className={className}>
      <rect x="10" y="20" width="22" height="12" rx="6" fill={knob} stroke={stroke} strokeWidth="2.2" />
      <rect x="128" y="20" width="22" height="12" rx="6" fill={knob} stroke={stroke} strokeWidth="2.2" />
      <rect x="30" y="13" width="100" height="26" rx="7" fill={wood} stroke={stroke} strokeWidth="2.3" />
      <path d="M40 20H120" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" opacity="0.3" />
      <circle cx="52" cy="31" r="1.4" fill={stroke} opacity="0.25" />
      <circle cx="104" cy="30" r="1.6" fill={stroke} opacity="0.25" />
    </svg>
  );
}

/** Sea salt dark chocolate chunk cookie */
export function CookieSvg({
  className = "w-16 h-16",
  tone = "light",
}: IllustrationProps) {
  const stroke = tone === "dark" ? "#F0A3B8" : "#43332C";
  const dough = tone === "dark" ? "rgba(251,248,243,0.1)" : "#EAC58B";
  const chip = tone === "dark" ? "rgba(240,163,184,0.45)" : "#4A2A1A";

  return (
    <svg viewBox="0 0 84 84" fill="none" aria-hidden="true" className={className}>
      <path
        d="M42 10C60 9 75 24 74 42C75 60 60 75 42 74C24 75 10 61 10 42C10 24 23 11 42 10Z"
        fill={dough}
        stroke={stroke}
        strokeWidth="2.3"
      />
      <path d="M26 27H34L32 35H25L26 27Z" fill={chip} />
      <path d="M49 23L56 26L53 33L46 30L49 23Z" fill={chip} />
      <path d="M35 45L45 43L46 53L36 54L35 45Z" fill={chip} />
      <circle cx="59" cy="48" r="4" fill={chip} />
      <circle cx="26" cy="54" r="3.2" fill={chip} />
      <path d="M42 36H44M52 39H54M30 41H32" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

/** Delicate twinkling pastry sparkles / flour flecks */
export function SparkleFlourSvg({
  className = "w-16 h-16",
  tone = "light",
}: IllustrationProps) {
  const star = tone === "dark" ? "#F0A3B8" : "#C25272";
  const dot = tone === "dark" ? "rgba(251,248,243,0.45)" : "#E0B99E";

  return (
    <svg viewBox="0 0 72 72" fill="none" aria-hidden="true" className={className}>
      <path d="M24 8L26.8 18.2L37 21L26.8 23.8L24 34L21.2 23.8L11 21L21.2 18.2L24 8Z" fill={star} opacity="0.72" />
      <path d="M52 36L53.8 42.2L60 44L53.8 45.8L52 52L50.2 45.8L44 44L50.2 42.2L52 36Z" fill={star} opacity="0.48" />
      <circle cx="48" cy="18" r="2.6" fill={dot} />
      <circle cx="18" cy="48" r="2.2" fill={dot} />
      <circle cx="34" cy="58" r="1.8" fill={star} opacity="0.45" />
    </svg>
  );
}
