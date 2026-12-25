import { useState } from 'react';
import { VehicleModel } from '../types';
import { isSafeMediaUrl } from '../utils/links';

interface VehicleIllustrationProps {
  vehicle: VehicleModel;
  colorHex?: string;
  accentHex?: string;
  className?: string;
  showStudioLabel?: boolean;
}

interface ProfilePaths {
  body: string;
  glass: string;
  beltline: string;
  hoodHighlight: string;
  wheelPositions: [number, number];
  wheelRadius: number;
  roofRack?: string;
  grille: string;
  headlight: string;
  taillight: string;
}

function getProfile(slug: string): ProfilePaths {
  switch (slug) {
    case 'brezza':
      return {
        body: 'M46 154 L46 126 Q48 111 66 105 L112 97 L154 67 Q166 59 188 59 L298 61 Q318 63 328 79 L346 107 L356 122 L356 154 Q356 162 346 162 L322 162 A27 27 0 0 0 268 162 L134 162 A27 27 0 0 0 80 162 L56 162 Q46 162 46 154 Z',
        glass: 'M127 97 L161 72 Q170 66 186 66 L228 66 L228 99 L127 99 Z M236 66 L293 67 Q307 69 315 81 L325 99 L236 99 Z',
        beltline: 'M62 114 L344 109',
        hoodHighlight: 'M72 108 L114 100 L158 72',
        wheelPositions: [107, 295],
        wheelRadius: 24,
        roofRack: 'M172 58 L300 58 L300 53 L172 53 Z',
        grille: 'M46 118 L57 118 L57 141 L46 141 Z',
        headlight: 'M49 110 L76 107 L72 118 L49 119 Z',
        taillight: 'M340 106 L355 107 L355 123 L341 122 Z',
      };
    case 'swift':
      return {
        body: 'M48 156 L50 132 Q54 113 78 106 L126 98 L166 72 Q182 63 206 63 L276 66 Q304 69 322 92 L346 114 L354 134 L352 156 Q350 162 341 162 L318 162 A25 25 0 0 0 268 162 L134 162 A25 25 0 0 0 84 162 L57 162 Q48 162 48 156 Z',
        glass: 'M140 98 L173 76 Q186 69 204 69 L228 70 L228 99 L140 99 Z M236 70 L274 72 Q295 75 307 93 L312 101 L236 101 Z',
        beltline: 'M72 121 Q208 112 340 118',
        hoodHighlight: 'M74 112 L126 101 L170 76',
        wheelPositions: [109, 293],
        wheelRadius: 22,
        grille: 'M49 124 L60 124 L59 144 L48 144 Z',
        headlight: 'M54 112 L86 107 L81 119 L53 121 Z',
        taillight: 'M335 110 L351 114 L351 128 L336 125 Z',
      };
    case 'dzire':
      return {
        body: 'M36 156 L39 132 Q43 114 66 108 L116 101 L156 72 Q170 64 192 64 L262 65 Q282 67 298 84 L318 103 L358 108 Q368 111 368 126 L367 156 Q366 162 356 162 L326 162 A25 25 0 0 0 276 162 L130 162 A25 25 0 0 0 80 162 L46 162 Q36 162 36 156 Z',
        glass: 'M129 101 L161 77 Q173 70 190 70 L220 70 L220 101 L129 101 Z M228 70 L259 71 Q275 72 287 86 L300 101 L228 101 Z',
        beltline: 'M58 119 L358 115',
        hoodHighlight: 'M66 111 L118 104 L160 76',
        wheelPositions: [105, 301],
        wheelRadius: 22,
        grille: 'M37 123 L48 123 L48 143 L37 143 Z',
        headlight: 'M42 112 L74 109 L70 120 L41 121 Z',
        taillight: 'M350 111 L367 112 L367 126 L350 124 Z',
      };
    case 'ertiga':
      return {
        body: 'M36 155 L38 128 Q42 110 64 103 L106 96 L152 63 Q166 56 188 56 L326 57 Q348 59 356 79 L364 114 L366 155 Q365 162 354 162 L326 162 A26 26 0 0 0 274 162 L128 162 A26 26 0 0 0 76 162 L46 162 Q36 162 36 155 Z',
        glass: 'M120 96 L156 68 Q169 62 186 62 L222 62 L222 97 L120 97 Z M230 62 L286 62 L286 97 L230 97 Z M294 62 L324 63 Q339 65 346 80 L351 98 L294 97 Z',
        beltline: 'M60 115 L358 108',
        hoodHighlight: 'M64 107 L108 99 L154 68',
        wheelPositions: [102, 300],
        wheelRadius: 23,
        grille: 'M37 120 L49 120 L49 142 L37 142 Z',
        headlight: 'M42 108 L76 104 L71 116 L41 117 Z',
        taillight: 'M351 96 L363 99 L364 126 L353 125 Z',
      };
    case 'wagonr':
      return {
        body: 'M64 155 L66 124 Q70 107 90 101 L126 95 L154 54 Q162 46 178 46 L312 47 Q326 49 331 63 L338 112 L340 155 Q339 162 329 162 L308 162 A23 23 0 0 0 262 162 L138 162 A23 23 0 0 0 92 162 L74 162 Q64 162 64 155 Z',
        glass: 'M138 94 L161 58 Q167 52 178 52 L224 52 L224 94 L138 94 Z M232 52 L306 53 Q317 55 322 67 L327 94 L232 94 Z',
        beltline: 'M84 108 L334 104',
        hoodHighlight: 'M88 103 L128 97 L157 57',
        wheelPositions: [115, 285],
        wheelRadius: 21,
        grille: 'M65 119 L74 119 L74 139 L65 139 Z',
        headlight: 'M69 107 L95 104 L91 116 L68 117 Z',
        taillight: 'M328 96 L337 98 L338 122 L329 121 Z',
      };
    case 'celerio':
      return {
        body: 'M56 156 L58 131 Q62 113 84 106 L128 98 L168 69 Q182 61 202 61 L282 63 Q306 66 320 88 L338 114 L344 135 L342 156 Q340 162 331 162 L310 162 A23 23 0 0 0 264 162 L138 162 A23 23 0 0 0 92 162 L66 162 Q56 162 56 156 Z',
        glass: 'M140 98 L173 74 Q185 68 202 68 L224 68 L224 98 L140 98 Z M232 68 L279 70 Q296 72 308 90 L314 100 L232 100 Z',
        beltline: 'M82 118 L334 114',
        hoodHighlight: 'M82 110 L128 101 L170 73',
        wheelPositions: [115, 287],
        wheelRadius: 21,
        grille: 'M57 124 L67 124 L67 142 L57 142 Z',
        headlight: 'M62 112 L90 108 L86 119 L61 121 Z',
        taillight: 'M327 109 L342 112 L342 126 L328 124 Z',
      };
    case 'alto-k10':
      return {
        body: 'M64 156 L66 132 Q70 116 90 109 L132 102 L166 75 Q178 68 198 68 L272 70 Q294 72 308 93 L326 115 L332 135 L330 156 Q328 162 319 162 L300 162 A22 22 0 0 0 256 162 L140 162 A22 22 0 0 0 96 162 L74 162 Q64 162 64 156 Z',
        glass: 'M142 102 L171 80 Q182 74 198 74 L220 74 L220 102 L142 102 Z M228 74 L268 76 Q285 78 296 95 L302 104 L228 104 Z',
        beltline: 'M86 121 L322 117',
        hoodHighlight: 'M88 113 L132 105 L168 79',
        wheelPositions: [118, 278],
        wheelRadius: 20,
        grille: 'M65 125 L75 125 L75 142 L65 142 Z',
        headlight: 'M70 115 L96 111 L92 122 L69 124 Z',
        taillight: 'M316 112 L330 115 L330 128 L317 126 Z',
      };
    case 'eeco':
    default:
      return {
        body: 'M56 154 L56 106 Q56 88 74 82 L106 78 L128 50 Q136 44 150 44 L334 45 Q346 46 348 60 L350 154 Q349 162 339 162 L318 162 A22 22 0 0 0 274 162 L134 162 A22 22 0 0 0 90 162 L66 162 Q56 162 56 154 Z',
        glass: 'M116 80 L135 55 Q141 50 152 50 L194 50 L194 82 L116 82 Z M202 50 L264 50 L264 82 L202 82 Z M272 50 L332 51 Q340 52 342 62 L343 82 L272 82 Z',
        beltline: 'M62 96 L348 94',
        hoodHighlight: 'M64 88 L108 81 L132 54',
        wheelPositions: [112, 296],
        wheelRadius: 20,
        grille: 'M56 116 L66 116 L66 138 L56 138 Z',
        headlight: 'M56 101 L76 100 L76 113 L56 114 Z',
        taillight: 'M340 98 L349 98 L349 128 L340 128 Z',
      };
  }
}

export function VehicleIllustration({
  vehicle,
  colorHex,
  accentHex,
  className = '',
  showStudioLabel = false,
}: VehicleIllustrationProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const canShowImage = Boolean(vehicle.imageUrl && isSafeMediaUrl(vehicle.imageUrl) && !imgFailed);

  const activeSwatch = vehicle.colorSwatches[0] || {
    name: 'Metallic Blue',
    hex: '#1B3B96',
    accentHex: '#2B59C3',
  };
  const bodyHex = colorHex || activeSwatch.hex;
  const bodyAccent = accentHex || activeSwatch.accentHex;
  const profile = getProfile(vehicle.slug);
  const gradientId = `car-body-${vehicle.slug}-${bodyHex.replace('#', '')}`;
  const isLightBody =
    bodyHex.toLowerCase().startsWith('#e') || bodyHex.toLowerCase().startsWith('#f');

  if (canShowImage) {
    return (
      <div className={`relative w-full h-full flex items-center justify-center overflow-hidden bg-white p-3 sm:p-4 ${className}`}>
        <img
          src={vehicle.imageUrl}
          alt={`${vehicle.name} – Authorized Maruti Suzuki ARENA Eluru`}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setImgFailed(true)}
          className="w-full h-full object-contain object-center transition-transform duration-300 group-hover:scale-[1.04]"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative w-full h-full flex flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-[#F4F6FA] via-[#EEF2F7] to-[#E3E8F0] select-none ${className}`}
      role="img"
      aria-label={`${vehicle.name} ${vehicle.bodyStyle} studio profile illustration`}
    >
      {/* Subtle architectural floor horizon */}
      <div
        className="absolute inset-x-0 bottom-0 h-[28%] bg-gradient-to-b from-[#DFE6F0]/70 to-[#CFD8E6]/60 border-t border-white/80"
        aria-hidden="true"
      />

      {/* Quiet studio model tag */}
      <div className="absolute top-3 left-4 right-4 flex items-center justify-between text-[11px] font-medium text-[#475569]">
        <span>{vehicle.bodyStyle}</span>
        {showStudioLabel && <span>Studio profile preview</span>}
      </div>

      <svg
        viewBox="0 0 400 205"
        className="relative z-10 w-[90%] max-w-[360px] h-auto transition-transform duration-300"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={gradientId} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor={bodyAccent} />
            <stop offset="55%" stopColor={bodyHex} />
            <stop offset="100%" stopColor={isLightBody ? '#CBD5E1' : '#0B1328'} />
          </linearGradient>
          <linearGradient id={`glass-${vehicle.slug}`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#1E293B" />
            <stop offset="100%" stopColor="#334155" />
          </linearGradient>
        </defs>

        {/* Ground contact shadow */}
        <ellipse cx="204" cy="176" rx="158" ry="9" fill="#0D1B3E" opacity="0.16" />
        <ellipse cx="204" cy="174" rx="142" ry="5" fill="#0D1B3E" opacity="0.2" />

        {/* Roof rack (Brezza) */}
        {profile.roofRack && (
          <path d={profile.roofRack} fill="#334155" opacity="0.85" />
        )}

        {/* Main sculpted body */}
        <path
          d={profile.body}
          fill={`url(#${gradientId})`}
          stroke={isLightBody ? '#94A3B8' : '#0D1B3E'}
          strokeWidth="1.2"
          strokeOpacity="0.4"
        />

        {/* Subtle shoulder crease */}
        <path
          d={profile.beltline}
          fill="none"
          stroke={isLightBody ? '#94A3B8' : '#FFFFFF'}
          strokeWidth="1.2"
          strokeOpacity={isLightBody ? '0.45' : '0.28'}
        />

        {/* Glass greenhouse */}
        <path d={profile.glass} fill={`url(#glass-${vehicle.slug})`} />

        {/* Glass specular glint */}
        <path
          d={profile.hoodHighlight}
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="1.5"
          strokeOpacity="0.35"
          strokeLinecap="round"
        />

        {/* Front grille & lights */}
        <path d={profile.grille} fill="#0F172A" opacity="0.85" />
        <path d={profile.headlight} fill="#F8FAFC" opacity="0.92" />
        <path d={profile.taillight} fill="#DC2626" opacity="0.88" />

        {/* Rocker trim */}
        <rect
          x="130"
          y="156"
          width="142"
          height="5"
          rx="2"
          fill="#0F172A"
          opacity="0.25"
        />

        {/* Wheels & multi-spoke alloys */}
        {profile.wheelPositions.map((cx, i) => (
          <g key={i} transform={`translate(${cx}, 160)`}>
            <circle r={profile.wheelRadius + 3} fill="#0F172A" />
            <circle r={profile.wheelRadius - 2} fill="#1E293B" />
            <circle r={profile.wheelRadius - 7} fill="#CBD5E1" />
            <circle r={profile.wheelRadius - 10} fill="#334155" />
            {[0, 60, 120, 180, 240, 300].map((angle) => (
              <rect
                key={angle}
                x="-1.5"
                y={-(profile.wheelRadius - 7)}
                width="3"
                height={profile.wheelRadius - 9}
                rx="1"
                fill="#E2E8F0"
                transform={`rotate(${angle})`}
              />
            ))}
            <circle r="4.5" fill="#94A3B8" />
            <circle r="2" fill="#0D1B3E" />
          </g>
        ))}
      </svg>

      {showStudioLabel && (
        <div className="relative z-10 mt-1 text-[11px] text-[#64748B] tracking-normal">
          Upload verified showroom photo via Dealer Admin
        </div>
      )}
    </div>
  );
}
