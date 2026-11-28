import React from 'react';
import { motion } from 'motion/react';
import { Language } from '../../types/bus';

export const BSRTCLogoIcon: React.FC<{ size?: number }> = ({ size = 40 }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
    <circle cx="32" cy="32" r="30" fill="#521C8E" />
    <circle cx="32" cy="32" r="24" fill="#FFFFFF" />
    <rect x="20" y="17" width="24" height="25" rx="5" fill="#521C8E" />
    <rect x="23" y="21" width="18" height="10" rx="2" fill="#FFFFFF" />
    <circle cx="25" cy="36.5" r="2" fill="#FFFFFF" />
    <circle cx="39" cy="36.5" r="2" fill="#FFFFFF" />
    <rect x="29" y="35.5" width="6" height="2" rx="1" fill="#FFFFFF" />
    <rect x="23" y="42" width="4" height="4" rx="1.5" fill="#521C8E" />
    <rect x="37" y="42" width="4" height="4" rx="1.5" fill="#521C8E" />
    <rect x="17" y="23" width="2.5" height="6" rx="1.25" fill="#521C8E" />
    <rect x="44.5" y="23" width="2.5" height="6" rx="1.25" fill="#521C8E" />
  </svg>
);

export const PurpleYellowCoachSvg: React.FC<{
  className?: string;
  grayscale?: boolean;
}> = ({ className = 'w-32 h-20', grayscale = false }) => (
  <svg
    viewBox="0 0 220 120"
    fill="none"
    className={className}
    style={grayscale ? { filter: 'grayscale(100%) opacity(0.85)' } : undefined}
    aria-label="BSRTC Purple and Yellow Bus"
  >
    <ellipse cx="110" cy="108" rx="92" ry="8" fill="rgba(26,22,37,0.12)" />
    {/* Bus main body */}
    <path
      d="M28 32C28 22 36 16 46 16H172C186 16 196 25 198 38L202 74C203 84 196 92 186 92H34C26 92 22 86 23 78L28 32Z"
      fill="#4D1A88"
    />
    {/* Yellow lower livery */}
    <path
      d="M24 62H199L202 76C203 85 196 92 186 92H34C26 92 22 86 23 78L24 62Z"
      fill="#FACC15"
    />
    {/* Front windshield */}
    <path d="M138 24H180C187 24 191 29 193 36L196 58H138V24Z" fill="#DCE6F5" />
    <path d="M143 28H177C182 28 185 32 187 37L189 54H143V28Z" fill="#2A3447" opacity="0.85" />
    {/* Side windows */}
    <rect x="38" y="26" width="22" height="24" rx="3" fill="#263145" />
    <rect x="64" y="26" width="22" height="24" rx="3" fill="#263145" />
    <rect x="90" y="26" width="22" height="24" rx="3" fill="#263145" />
    <rect x="116" y="26" width="18" height="24" rx="3" fill="#263145" />
    {/* Destination LED */}
    <rect x="148" y="20" width="32" height="6" rx="2" fill="#1E1B2E" />
    <rect x="151" y="22" width="26" height="2" rx="1" fill="#FBBF24" />
    {/* BSRTC text stripe */}
    <rect x="42" y="68" width="82" height="12" rx="2" fill="#4D1A88" />
    <text x="83" y="77" textAnchor="middle" fill="#FFFFFF" fontSize="8" fontWeight="700" fontFamily="sans-serif">
      BSRTC BIHAR
    </text>
    {/* Headlights & grille */}
    <rect x="148" y="72" width="12" height="6" rx="2" fill="#FFFFFF" />
    <rect x="184" y="72" width="10" height="6" rx="2" fill="#FFFFFF" />
    <rect x="164" y="74" width="16" height="8" rx="1.5" fill="#1F2937" />
    <rect x="163" y="84" width="18" height="5" rx="1" fill="#FFFFFF" />
    <text x="172" y="88" textAnchor="middle" fill="#111827" fontSize="4" fontWeight="700">
      BSRTC
    </text>
    {/* Wheels */}
    <circle cx="62" cy="92" r="13" fill="#1F2937" />
    <circle cx="62" cy="92" r="6.5" fill="#D1D5DB" />
    <circle cx="62" cy="92" r="2.5" fill="#374151" />
    <circle cx="150" cy="92" r="13" fill="#1F2937" />
    <circle cx="150" cy="92" r="6.5" fill="#D1D5DB" />
    <circle cx="150" cy="92" r="2.5" fill="#374151" />
    {/* Side mirror */}
    <path d="M196 36H206V52H199" stroke="#374151" strokeWidth="2.5" strokeLinecap="round" />
  </svg>
);

export const PinkCoachSvg: React.FC<{ className?: string }> = ({ className = 'w-32 h-20' }) => (
  <svg viewBox="0 0 220 120" fill="none" className={className} aria-label="BSRTC Pink Bus">
    <ellipse cx="110" cy="108" rx="92" ry="8" fill="rgba(236,72,153,0.16)" />
    <path
      d="M28 30C28 20 36 15 46 15H172C186 15 196 24 198 37L202 74C203 84 196 92 186 92H34C26 92 22 86 23 78L28 30Z"
      fill="#F43F8E"
    />
    <path
      d="M24 62H199L202 76C203 85 196 92 186 92H34C26 92 22 86 23 78L24 62Z"
      fill="#DB2777"
    />
    {/* Accent white ribbon */}
    <path d="M32 68C64 60 98 76 132 67V76C98 85 64 70 32 77V68Z" fill="#FCE7F3" opacity="0.85" />
    {/* Windshield */}
    <path d="M138 23H180C187 23 191 28 193 35L196 57H138V23Z" fill="#FDF2F8" />
    <path d="M143 27H177C182 27 185 31 187 36L189 53H143V27Z" fill="#312E45" opacity="0.85" />
    {/* Windows */}
    <rect x="38" y="25" width="22" height="23" rx="3" fill="#312E45" />
    <rect x="64" y="25" width="22" height="23" rx="3" fill="#312E45" />
    <rect x="90" y="25" width="22" height="23" rx="3" fill="#312E45" />
    <rect x="116" y="25" width="18" height="23" rx="3" fill="#312E45" />
    {/* LED board */}
    <rect x="148" y="19" width="32" height="6" rx="2" fill="#1E1B2E" />
    <text x="164" y="23.5" textAnchor="middle" fill="#F9A8D4" fontSize="4.2" fontWeight="700">
      PINK BUS
    </text>
    {/* BSRTC Badge */}
    <text x="82" y="83" textAnchor="middle" fill="#FFFFFF" fontSize="8" fontWeight="800" fontFamily="sans-serif">
      BSRTC PINK
    </text>
    {/* Headlights */}
    <rect x="148" y="72" width="12" height="6" rx="2" fill="#FFFFFF" />
    <rect x="184" y="72" width="10" height="6" rx="2" fill="#FFFFFF" />
    <rect x="164" y="74" width="16" height="8" rx="1.5" fill="#1F2937" />
    {/* Wheels */}
    <circle cx="62" cy="92" r="13" fill="#1F2937" />
    <circle cx="62" cy="92" r="6.5" fill="#FCE7F3" />
    <circle cx="62" cy="92" r="2.5" fill="#DB2777" />
    <circle cx="150" cy="92" r="13" fill="#1F2937" />
    <circle cx="150" cy="92" r="6.5" fill="#FCE7F3" />
    <circle cx="150" cy="92" r="2.5" fill="#DB2777" />
  </svg>
);

export const SplashBackdropSvg: React.FC = () => (
  <svg viewBox="0 0 390 280" fill="none" className="w-full h-auto pointer-events-none" aria-hidden="true">
    {/* Subtle Bihar state silhouette */}
    <path
      d="M72 64L105 42L144 48L178 24L224 28L276 20L322 36L342 66L318 106L328 142L292 162L244 156L205 170L154 166L106 178L68 148L54 104L72 64Z"
      fill="#EFEAF8"
      opacity="0.7"
    />
    {/* Left heritage dome silhouette (Golghar/Patna High Court style) */}
    <g opacity="0.22" fill="#9D8BBF">
      <rect x="12" y="138" width="76" height="66" rx="2" />
      <path d="M24 138C24 114 76 114 76 138H24Z" />
      <rect x="47" y="106" width="6" height="12" />
      <rect x="20" y="152" width="10" height="22" rx="5" fill="#FFFFFF" />
      <rect x="45" y="152" width="10" height="22" rx="5" fill="#FFFFFF" />
      <rect x="70" y="152" width="10" height="22" rx="5" fill="#FFFFFF" />
    </g>
    {/* Right temple spire silhouette (Mahabodhi / Vishnupad style) */}
    <g opacity="0.22" fill="#9D8BBF">
      <path d="M318 198L332 96H346L360 198H318Z" />
      <rect x="336" y="84" width="6" height="12" />
      <path d="M294 198L302 146H312L320 198H294Z" />
      <path d="M358 198L366 146H376L384 198H358Z" />
    </g>
    {/* Highway road curve */}
    <path d="M0 218C120 198 260 202 390 232V280H0V218Z" fill="#E9E4F5" />
    <path d="M0 242C120 226 260 228 390 256" stroke="#FFFFFF" strokeWidth="3" strokeDasharray="14 10" />
  </svg>
);

export const PatnaInteractiveMap: React.FC<{
  lang?: Language;
  variant?: 'home' | 'tracking' | 'tracking-zoom';
  onSelectBus?: (busId: string) => void;
  etaMins?: number;
  distanceKm?: string;
  isPink?: boolean;
}> = ({
  lang = 'en',
  variant = 'home',
  onSelectBus,
  etaMins = 6,
  distanceKm = '1.4 km',
  isPink = false,
}) => {
  const labels =
    lang === 'hi'
      ? {
          patna: 'पटना',
          patnaJn: 'पटना जंक्शन',
          gandhiMaidan: 'गांधी मैदान',
          mithapur: 'मिठापुर बस स्टैंड',
          kankarbagh: 'कंकड़बाग',
          rajendra: 'राजेंद्र नगर',
          boringRoad: 'बोरिंग रोड',
          min5: '5 मिनट',
          min2: '2 मिनट',
          min3: '3 मिनट',
          busesNearby: '2 बसें पास में',
          pinkNearby: '1 पिंक बस पास में',
        }
      : {
          patna: 'Patna',
          patnaJn: 'Patna Junction',
          gandhiMaidan: 'Gandhi Maidan',
          mithapur: 'Mithapur Bus Stand',
          kankarbagh: 'Kankarbagh',
          rajendra: 'Rajendra Nagar',
          boringRoad: 'Boring Road',
          min5: '5 min',
          min2: '2 min',
          min3: '3 min',
          busesNearby: '2 Buses nearby',
          pinkNearby: '1 Pink Buses Nearby',
        };

  return (
    <div className="relative w-full h-full overflow-hidden bg-[#F1F4EC] select-none">
      {/* Vector street map of Patna */}
      <svg viewBox="0 0 400 240" className="w-full h-full object-cover" aria-hidden="true">
        {/* Parks / Green zones */}
        <rect x="172" y="76" width="44" height="32" rx="8" fill="#D5ECC8" />
        <rect x="235" y="160" width="38" height="24" rx="6" fill="#D5ECC8" />
        <rect x="42" y="132" width="32" height="22" rx="6" fill="#D5ECC8" />
        {/* Major roads */}
        <path d="M0 54Q140 62 280 34T400 48" stroke="#FDE68A" strokeWidth="7" fill="none" />
        <path d="M0 112Q135 128 248 92T400 118" stroke="#FFFFFF" strokeWidth="6" fill="none" />
        <path d="M62 0Q95 95 142 240" stroke="#FFFFFF" strokeWidth="5" fill="none" />
        <path d="M188 0Q184 115 215 240" stroke="#FDE68A" strokeWidth="6" fill="none" />
        <path d="M292 0Q268 120 318 240" stroke="#FFFFFF" strokeWidth="5" fill="none" />
        <path d="M0 176Q175 162 400 188" stroke="#FFFFFF" strokeWidth="5" fill="none" />
        {/* Secondary grid lines */}
        <path d="M20 82H380M20 144H380M115 20V220M252 20V220" stroke="#E5E8DC" strokeWidth="2.5" fill="none" />
        {/* Highway badges */}
        <rect x="242" y="25" width="16" height="12" rx="3" fill="#FACC15" />
        <text x="250" y="34" textAnchor="middle" fontSize="7" fontWeight="700" fill="#1F2937">30</text>
        <rect x="260" y="128" width="16" height="12" rx="3" fill="#FACC15" />
        <text x="268" y="137" textAnchor="middle" fontSize="7" fontWeight="700" fill="#1F2937">31</text>

        {/* Active Live Route Path */}
        {variant === 'home' ? (
          <>
            <path
              d="M68 38C105 68 148 84 162 118C188 122 252 94 316 92"
              stroke="#7C3AED"
              strokeWidth="3"
              strokeDasharray="5 4"
              fill="none"
            />
            <path
              d="M158 142C194 128 225 104 268 92"
              stroke="#EC4899"
              strokeWidth="3"
              fill="none"
            />
          </>
        ) : (
          <path
            d="M118 205C142 162 162 146 184 122C206 98 228 76 244 36"
            stroke={isPink ? '#F03881' : '#521C8E'}
            strokeWidth="3.5"
            strokeDasharray="6 4"
            fill="none"
          />
        )}

        {/* Map Place Labels */}
        <text x="218" y="64" fontSize="14" fontWeight="700" fill="#374151">{labels.patna}</text>
        <text x="115" y="64" fontSize="8" fontWeight="600" fill="#6B7280">{labels.kankarbagh}</text>
        <text x="194" y="102" fontSize="8.5" fontWeight="600" fill="#15803D" textAnchor="middle">{labels.gandhiMaidan}</text>
        <text x="148" y="88" fontSize="8" fontWeight="600" fill="#4B5563" textAnchor="end">{labels.patnaJn}</text>
        <text x="64" y="148" fontSize="8" fontWeight="600" fill="#6B7280">{labels.rajendra}</text>

        {variant !== 'home' && (
          <>
            <circle cx="118" cy="205" r="6" fill="#521C8E" />
            <circle cx="118" cy="205" r="2.5" fill="#FFFFFF" />
            <circle cx="244" cy="36" r="7" fill="#EF4444" />
            <circle cx="244" cy="36" r="2.8" fill="#FFFFFF" />
            {/* User blue dot with GPS ping */}
            <circle cx="218" cy="196" r="14" fill="#3B82F6" opacity="0.2" />
            <circle cx="218" cy="196" r="6" fill="#2563EB" stroke="#FFFFFF" strokeWidth="2" />
          </>
        )}
      </svg>

      {/* Interactive Bus Pins */}
      {variant === 'home' ? (
        <>
          <div className="absolute top-3 right-3 flex flex-col gap-1.5 items-end">
            <button
              type="button"
              onClick={() => onSelectBus?.('local-1')}
              className="flex items-center gap-1.5 bg-white/95 backdrop-blur px-2.5 py-1 rounded-full shadow-md border border-[#E5DFF3] text-[11px] font-semibold text-[#1A1625] hover:bg-[#F5F1FB]"
            >
              <span className="text-[#521C8E]">🚌</span>
              <span>{labels.busesNearby}</span>
            </button>
            <button
              type="button"
              onClick={() => onSelectBus?.('local-2')}
              className="flex items-center gap-1.5 bg-[#F43F8E] px-2.5 py-1 rounded-full shadow-md text-[11px] font-semibold text-white hover:bg-[#DB2777]"
            >
              <span>🌸</span>
              <span>{labels.pinkNearby}</span>
            </button>
          </div>

          {/* Bus 1 Pin */}
          <motion.button
            type="button"
            onClick={() => onSelectBus?.('local-1')}
            animate={{ x: [0, 8, 0], y: [0, 4, 0] }}
            transition={{ repeat: Infinity, duration: 5.5, ease: 'easeInOut' }}
            className="absolute top-3 left-6 flex flex-col items-center group"
            title="BSRTC Express - 5 min"
          >
            <span className="bg-white px-2 py-0.5 rounded-md shadow text-[10px] font-bold text-[#521C8E] mb-0.5">
              {labels.min5}
            </span>
            <div className="w-10 h-6 bg-[#4D1A88] rounded-md border-2 border-[#FACC15] shadow-md flex items-center justify-center text-[9px] text-white font-bold group-hover:scale-110 transition-transform">
              BUS
            </div>
          </motion.button>

          {/* Bus 2 Pin (Pink Bus) */}
          <motion.button
            type="button"
            onClick={() => onSelectBus?.('local-2')}
            animate={{ x: [0, -6, 0], y: [0, -5, 0] }}
            transition={{ repeat: Infinity, duration: 6.2, ease: 'easeInOut' }}
            className="absolute top-[52%] left-[36%] flex flex-col items-center group"
            title="BSRTC Pink Bus - 3 min"
          >
            <div className="w-10 h-6 bg-[#F03881] rounded-md border-2 border-white shadow-md flex items-center justify-center text-[8px] text-white font-bold group-hover:scale-110 transition-transform">
              PINK
            </div>
            <span className="bg-white px-2 py-0.5 rounded-md shadow text-[10px] font-bold text-[#DB2777] mt-0.5">
              {labels.min3}
            </span>
          </motion.button>

          {/* Bus 3 Pin */}
          <motion.button
            type="button"
            onClick={() => onSelectBus?.('local-3')}
            animate={{ x: [0, -7, 0], y: [0, 4, 0] }}
            transition={{ repeat: Infinity, duration: 4.8, ease: 'easeInOut' }}
            className="absolute top-[36%] right-9 flex flex-col items-center group"
            title="BSRTC Deluxe - 2 min"
          >
            <span className="bg-white px-2 py-0.5 rounded-md shadow text-[10px] font-bold text-[#521C8E] mb-0.5">
              {labels.min2}
            </span>
            <div className="w-10 h-6 bg-[#4D1A88] rounded-md border-2 border-[#FACC15] shadow-md flex items-center justify-center text-[9px] text-white font-bold group-hover:scale-110 transition-transform">
              BUS
            </div>
          </motion.button>
        </>
      ) : (
        <>
          {/* Live tracking overlays */}
          <div className="absolute top-3 left-3 bg-white/95 backdrop-blur rounded-xl px-3 py-1.5 shadow-md border border-[#E5DFF3]">
            <p className="text-[10px] text-[#5C5868] font-medium">Arriving in</p>
            <p className="text-sm font-bold text-[#521C8E] leading-tight tabular-nums">{etaMins} mins</p>
            <p className="text-[10px] text-[#8A8696] tabular-nums">({distanceKm} away)</p>
          </div>
          <div className="absolute top-3 right-3 bg-white/95 backdrop-blur rounded-lg px-2.5 py-1 shadow text-[11px] font-semibold text-[#1A1625]">
            {labels.gandhiMaidan}
          </div>
          <div className="absolute top-[34%] left-[38%] bg-white/95 px-2 py-1 rounded-lg shadow text-[10px] font-semibold text-[#1A1625]">
            {labels.mithapur}
          </div>
          <div className="absolute top-[35%] right-3 bg-white/95 px-2 py-1 rounded-lg shadow text-[10px] font-semibold text-[#1A1625] flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-slate-400" />
            {labels.boringRoad}
          </div>
          <div className="absolute bottom-2.5 left-3 bg-white/95 px-2.5 py-1 rounded-lg shadow text-[10px] font-semibold text-[#1A1625]">
            {labels.patnaJn}
          </div>

          {/* Animated Moving Coach on route with GPS pulse */}
          <motion.div
            animate={{ x: [0, 14, 0], y: [0, -10, 0] }}
            transition={{ repeat: Infinity, duration: 7, ease: 'easeInOut' }}
            className="absolute top-[48%] left-[36%] -translate-x-1/2 -translate-y-1/2 flex flex-col items-center"
          >
            <span
              className="text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow mb-1 tabular-nums"
              style={{ backgroundColor: isPink ? '#F03881' : '#521C8E' }}
            >
              {distanceKm} away
            </span>
            <div className="relative w-12 h-12 flex items-center justify-center">
              <motion.span
                animate={{ scale: [1, 1.75, 1], opacity: [0.45, 0, 0.45] }}
                transition={{ repeat: Infinity, duration: 2, ease: 'easeOut' }}
                className="absolute inset-0 rounded-full"
                style={{ backgroundColor: isPink ? '#F03881' : '#521C8E' }}
              />
              <div
                className="relative w-8 h-8 rounded-full border-2 border-[#FACC15] shadow-lg flex items-center justify-center text-white text-xs font-bold"
                style={{ backgroundColor: isPink ? '#F03881' : '#4D1A88' }}
              >
                🚌
              </div>
            </div>
          </motion.div>
        </>
      )}
    </div>
  );
};

export const QrCodeMatrix: React.FC<{ seed?: string; size?: number }> = ({
  seed = 'BSRTC25052409141',
  size = 136,
}) => {
  // Deterministic 15x15 matrix for crisp QR visual
  const gridSize = 15;
  const cells: boolean[] = [];
  let hash = 0;
  for (let i = 0; i < seed.length; i++) {
    hash = (hash * 31 + seed.charCodeAt(i)) % 1000003;
  }

  for (let r = 0; r < gridSize; r++) {
    for (let c = 0; c < gridSize; c++) {
      const inTopLeft = r < 5 && c < 5;
      const inTopRight = r < 5 && c >= gridSize - 5;
      const inBottomLeft = r >= gridSize - 5 && c < 5;
      if (inTopLeft || inTopRight || inBottomLeft) {
        const lr = r >= gridSize - 5 ? r - (gridSize - 5) : r;
        const lc = c >= gridSize - 5 ? c - (gridSize - 5) : c;
        const border = lr === 0 || lr === 4 || lc === 0 || lc === 4;
        const center = lr === 2 && lc === 2;
        cells.push(border || center);
      } else {
        const v = (hash + r * 17 + c * 29 + r * c * 7) % 11;
        cells.push(v % 2 === 0 || v === 3);
      }
    }
  }

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${gridSize} ${gridSize}`}
      className="bg-white rounded-lg"
      aria-label={`QR Code for ${seed}`}
    >
      {cells.map((filled, idx) => {
        if (!filled) return null;
        const r = Math.floor(idx / gridSize);
        const c = idx % gridSize;
        return <rect key={idx} x={c} y={r} width={0.92} height={0.92} fill="#16142A" rx={0.1} />;
      })}
    </svg>
  );
};

export const CitySkylineSvg: React.FC = () => (
  <svg viewBox="0 0 390 120" fill="none" className="w-full h-28 opacity-35" aria-hidden="true">
    <path d="M12 118V42H54V118M62 118V22H108V118M116 118V56H152V118M164 118V72H214V118M228 118V44H284V118M296 118V28H352V118M358 118V60H386V118" stroke="#9CA3AF" strokeWidth="1.5" />
    <rect x="24" y="54" width="14" height="12" stroke="#9CA3AF" strokeWidth="1.2" />
    <rect x="74" y="34" width="22" height="16" stroke="#9CA3AF" strokeWidth="1.2" />
    <rect x="74" y="58" width="22" height="16" stroke="#9CA3AF" strokeWidth="1.2" />
    <rect x="240" y="58" width="32" height="14" stroke="#9CA3AF" strokeWidth="1.2" />
    <text x="256" y="68" textAnchor="middle" fontSize="7" fill="#6B7280" fontWeight="700">CAFÉ</text>
    <path d="M0 118H390" stroke="#9CA3AF" strokeWidth="1.5" />
    <ellipse cx="220" cy="18" rx="16" ry="6" stroke="#9CA3AF" strokeWidth="1.2" />
    <ellipse cx="328" cy="28" rx="12" ry="4.5" stroke="#9CA3AF" strokeWidth="1.2" />
  </svg>
);

export const EPassAvatarSvg: React.FC<{
  type: 'student' | 'women' | 'senior' | 'divyang';
}> = ({ type }) => {
  if (type === 'student') {
    return (
      <svg viewBox="0 0 90 96" className="w-20 h-22 shrink-0" aria-hidden="true">
        <rect width="90" height="96" rx="14" fill="#EDE9FE" />
        <circle cx="45" cy="36" r="16" fill="#FDBA74" />
        <path d="M29 33C29 21 61 21 61 33C56 27 34 27 29 33Z" fill="#1E293B" />
        <circle cx="39" cy="37" r="1.8" fill="#1E293B" />
        <circle cx="51" cy="37" r="1.8" fill="#1E293B" />
        <path d="M40 44Q45 47 50 44" stroke="#9A3412" strokeWidth="1.8" strokeLinecap="round" fill="none" />
        <path d="M22 96C22 68 68 68 68 96H22Z" fill="#1D4ED8" />
        <path d="M36 68L45 78L54 68" fill="#FFFFFF" />
        <rect x="20" y="66" width="8" height="28" rx="3" fill="#0F172A" />
      </svg>
    );
  }
  if (type === 'women') {
    return (
      <svg viewBox="0 0 90 96" className="w-20 h-22 shrink-0" aria-hidden="true">
        <rect width="90" height="96" rx="14" fill="#FCE7F3" />
        <path d="M24 44C24 20 66 20 66 44V66H24V44Z" fill="#1E293B" />
        <circle cx="45" cy="38" r="15" fill="#FDBA74" />
        <circle cx="40" cy="39" r="1.7" fill="#1E293B" />
        <circle cx="50" cy="39" r="1.7" fill="#1E293B" />
        <path d="M41 45Q45 48 49 45" stroke="#9A3412" strokeWidth="1.8" strokeLinecap="round" fill="none" />
        <path d="M22 96C22 68 68 68 68 96H22Z" fill="#F43F8E" />
      </svg>
    );
  }
  if (type === 'senior') {
    return (
      <svg viewBox="0 0 90 96" className="w-20 h-22 shrink-0" aria-hidden="true">
        <rect width="90" height="96" rx="14" fill="#FFEDD5" />
        <circle cx="45" cy="38" r="16" fill="#FED7AA" />
        <path d="M29 34C30 22 60 22 61 34Z" fill="#E2E8F0" />
        <circle cx="39" cy="39" r="4.5" stroke="#334155" strokeWidth="1.6" fill="none" />
        <circle cx="51" cy="39" r="4.5" stroke="#334155" strokeWidth="1.6" fill="none" />
        <line x1="43.5" y1="39" x2="46.5" y2="39" stroke="#334155" strokeWidth="1.6" />
        <path d="M32 45C36 56 54 56 58 45" fill="#E2E8F0" />
        <path d="M22 96C22 68 68 68 68 96H22Z" fill="#475569" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 90 96" className="w-20 h-22 shrink-0" aria-hidden="true">
      <rect width="90" height="96" rx="14" fill="#DCFCE7" />
      <circle cx="45" cy="32" r="13" fill="#FDBA74" />
      <path d="M32 29C34 19 56 19 58 29Z" fill="#1E293B" />
      <path d="M28 74C28 54 62 54 62 74H28Z" fill="#1D4ED8" />
      <circle cx="45" cy="76" r="14" stroke="#1E293B" strokeWidth="3.5" fill="none" />
      <circle cx="45" cy="76" r="4" fill="#64748B" />
    </svg>
  );
};
