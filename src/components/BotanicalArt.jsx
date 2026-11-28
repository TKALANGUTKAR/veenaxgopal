import React from 'react';

/**
 * Royal gold & crimson floral corner ornament
 * Inspired by ornate Indian wedding card metallic flourishes
 */
export function BotanicalCornerSpray({ className = '', flipX = false, flipY = false }) {
  const transform = `scale(${flipX ? -1 : 1}, ${flipY ? -1 : 1})`;

  return (
    <svg
      viewBox="0 0 260 260"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <g transform={`translate(130, 130) ${transform} translate(-130, -130)`}>
        {/* Sweeping gold filigree stems */}
        <path
          d="M24 236 C56 178, 92 128, 174 62"
          stroke="url(#goldStem1)"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M42 206 C84 180, 136 168, 214 146"
          stroke="url(#goldStem2)"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <path
          d="M66 172 C52 120, 62 72, 92 28"
          stroke="url(#goldStem2)"
          strokeWidth="1.1"
          strokeLinecap="round"
        />

        {/* Curling filigree scrolls */}
        <path
          d="M32 224 C22 212, 18 196, 28 184 C38 172, 52 178, 48 190"
          stroke="#C6943E"
          strokeWidth="0.9"
          fill="none"
          strokeLinecap="round"
        />
        <path
          d="M174 62 C186 50, 198 48, 204 56 C210 64, 200 72, 192 68"
          stroke="#C6943E"
          strokeWidth="0.9"
          fill="none"
          strokeLinecap="round"
        />

        {/* Gold metallic leaves */}
        {[
          { x: 112, y: 114, r: -34, s: 1.05 },
          { x: 136, y: 92, r: -52, s: 0.92 },
          { x: 158, y: 74, r: -28, s: 0.85 },
          { x: 174, y: 62, r: -44, s: 0.72 },
          { x: 96, y: 142, r: 16, s: 1.0 },
          { x: 126, y: 172, r: -14, s: 1.04 },
          { x: 162, y: 162, r: -22, s: 0.94 },
          { x: 194, y: 150, r: -8, s: 0.82 },
          { x: 64, y: 108, r: -78, s: 0.95 },
          { x: 74, y: 72, r: -58, s: 0.85 },
          { x: 86, y: 44, r: -68, s: 0.74 },
        ].map((leaf, i) => (
          <g
            key={i}
            transform={`translate(${leaf.x}, ${leaf.y}) rotate(${leaf.r}) scale(${leaf.s})`}
          >
            <path
              d="M0 0 C10 -9, 26 -7, 36 0 C26 7, 10 9, 0 0 Z"
              fill={`url(#goldLeaf${i % 2 === 0 ? 'A' : 'B'})`}
              stroke="#A87A2F"
              strokeWidth="0.7"
            />
            <path
              d="M2 0 C13 -1, 24 -0.5, 33 0"
              stroke="#C6943E"
              strokeWidth="0.5"
              strokeOpacity="0.7"
            />
          </g>
        ))}

        {/* Pearl / diamond accent dots */}
        {[
          [160, 36, 4.2],
          [148, 48, 3.2],
          [184, 54, 3.8],
          [120, 30, 3.8],
          [178, 206, 3.9],
          [152, 228, 3.4],
        ].map(([cx, cy, r], idx) => (
          <g key={idx}>
            <circle
              cx={cx}
              cy={cy}
              r={r}
              fill="url(#pearlGradCorner)"
              stroke="#A87A2F"
              strokeWidth="0.6"
            />
          </g>
        ))}

        {/* Primary gold flower (lower-left focal) */}
        <g transform="translate(66, 184)">
          <circle cx="0" cy="0" r="20" fill="none" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => (
            <path
              key={i}
              d={`M0 0 C8 -16, -8 -16, 0 0`}
              fill="url(#goldPetalGrad)"
              stroke="#A87A2F"
              strokeWidth="0.6"
              transform={`rotate(${angle})`}
              style={{ transformOrigin: '0 -12px' }}
            />
          ))}
          {/* Petal shapes radiating out */}
          {[0, 60, 120, 180, 240, 300].map((angle, i) => (
            <ellipse
              key={`petal-${i}`}
              cx="0"
              cy="-15"
              rx="7"
              ry="14"
              fill="url(#goldPetalGrad)"
              stroke="#A87A2F"
              strokeWidth="0.65"
              transform={`rotate(${angle})`}
            />
          ))}
          {/* Inner petals */}
          {[30, 90, 150, 210, 270, 330].map((angle, i) => (
            <ellipse
              key={`inner-${i}`}
              cx="0"
              cy="-10"
              rx="5"
              ry="9"
              fill="url(#goldPetalInner)"
              stroke="#C6943E"
              strokeWidth="0.5"
              transform={`rotate(${angle})`}
            />
          ))}
          {/* Center pearl */}
          <circle cx="0" cy="0" r="6" fill="url(#pearlGradCorner)" stroke="#A87A2F" strokeWidth="0.7" />
          <circle cx="-1.5" cy="-2" r="2" fill="rgba(255,255,255,0.45)" />
        </g>

        {/* Small crimson rose accent */}
        <g transform="translate(106, 134) rotate(-25)">
          {[0, 72, 144, 216, 288].map((angle, i) => (
            <ellipse
              key={i}
              cx="0"
              cy="-9"
              rx="5.5"
              ry="9"
              fill={i % 2 === 0 ? '#8B1A1A' : '#6E1414'}
              stroke="#5C1212"
              strokeWidth="0.6"
              transform={`rotate(${angle})`}
            />
          ))}
          <circle cx="0" cy="0" r="4" fill="url(#pearlGradCorner)" stroke="#A87A2F" strokeWidth="0.6" />
        </g>

        {/* Gradients */}
        <defs>
          <linearGradient id="goldStem1" x1="24" y1="236" x2="174" y2="62" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#A87A2F" />
            <stop offset="50%" stopColor="#D4A853" />
            <stop offset="100%" stopColor="#E8C36A" />
          </linearGradient>
          <linearGradient id="goldStem2" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#A87A2F" />
            <stop offset="100%" stopColor="#D4A853" />
          </linearGradient>
          <linearGradient id="goldLeafA" x1="0" y1="-8" x2="36" y2="8" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#D4A853" />
            <stop offset="50%" stopColor="#E8C36A" />
            <stop offset="100%" stopColor="#C6943E" />
          </linearGradient>
          <linearGradient id="goldLeafB" x1="0" y1="8" x2="36" y2="-8" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#C6943E" />
            <stop offset="50%" stopColor="#D4A853" />
            <stop offset="100%" stopColor="#A87A2F" />
          </linearGradient>
          <linearGradient id="goldPetalGrad" x1="0" y1="0" x2="0" y2="-28" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#C6943E" />
            <stop offset="45%" stopColor="#D4A853" />
            <stop offset="100%" stopColor="#E8C36A" />
          </linearGradient>
          <linearGradient id="goldPetalInner" x1="0" y1="0" x2="0" y2="-18" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#D4A853" />
            <stop offset="100%" stopColor="#F0D88A" />
          </linearGradient>
          <radialGradient id="pearlGradCorner" cx="35%" cy="32%" r="68%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="40%" stopColor="#F5ECD8" />
            <stop offset="80%" stopColor="#D4A853" />
            <stop offset="100%" stopColor="#A87A2F" />
          </radialGradient>
        </defs>
      </g>
    </svg>
  );
}

/**
 * Centered gold filigree line-art crest (for section dividers)
 */
export function BotanicalLineCrest({ className = '' }) {
  return (
    <svg
      viewBox="0 0 220 52"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Left gold filigree arc */}
      <path d="M104 28 C76 28, 48 24, 16 18" stroke="#C6943E" strokeWidth="1" />
      <path d="M84 27 C72 17, 58 12, 46 12" stroke="#D4A853" strokeWidth="0.85" />
      <path
        d="M78 26 C68 18, 56 19, 48 25 C58 29, 70 29, 78 26 Z"
        fill="#C6943E"
        fillOpacity="0.6"
        stroke="#A87A2F"
        strokeWidth="0.75"
      />
      <path
        d="M52 22 C44 13, 32 14, 24 20 C34 25, 45 25, 52 22 Z"
        fill="#D4A853"
        fillOpacity="0.5"
        stroke="#A87A2F"
        strokeWidth="0.75"
      />
      <circle cx="44" cy="11" r="2.6" fill="#E8C36A" stroke="#A87A2F" strokeWidth="0.7" />

      {/* Center gold medallion */}
      <g transform="translate(110, 26)">
        <circle cx="0" cy="0" r="10.5" fill="#3A1010" stroke="#C6943E" strokeWidth="1" />
        <circle cx="0" cy="0" r="7" fill="none" stroke="#D4A853" strokeWidth="0.5" strokeDasharray="1.5 2" />
        <text x="0" y="1" textAnchor="middle" dominantBaseline="middle"
          fill="#E8C36A" fontFamily="Cormorant Garamond, serif" fontSize="8" fontWeight="400"
          letterSpacing="1">✦</text>
      </g>

      {/* Right mirrored */}
      <g transform="translate(220, 0) scale(-1, 1)">
        <path d="M104 28 C76 28, 48 24, 16 18" stroke="#C6943E" strokeWidth="1" />
        <path d="M84 27 C72 17, 58 12, 46 12" stroke="#D4A853" strokeWidth="0.85" />
        <path
          d="M78 26 C68 18, 56 19, 48 25 C58 29, 70 29, 78 26 Z"
          fill="#C6943E"
          fillOpacity="0.6"
          stroke="#A87A2F"
          strokeWidth="0.75"
        />
        <path
          d="M52 22 C44 13, 32 14, 24 20 C34 25, 45 25, 52 22 Z"
          fill="#D4A853"
          fillOpacity="0.5"
          stroke="#A87A2F"
          strokeWidth="0.75"
        />
        <circle cx="44" cy="11" r="2.6" fill="#E8C36A" stroke="#A87A2F" strokeWidth="0.7" />
      </g>
    </svg>
  );
}

/**
 * Floating vertical gold leaf stem for parallax in Our Story section
 */
export function FloatingOliveStem({ className = '', mirrored = false }) {
  return (
    <svg
      viewBox="0 0 120 340"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={mirrored ? { transform: 'scaleX(-1)' } : undefined}
      aria-hidden="true"
    >
      <path
        d="M58 326 C48 252, 68 176, 54 98 C48 64, 54 34, 62 14"
        stroke="#C6943E"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
      {[
        { x: 56, y: 274, r: -42 },
        { x: 54, y: 230, r: 36 },
        { x: 58, y: 186, r: -40 },
        { x: 60, y: 144, r: 32 },
        { x: 56, y: 102, r: -44 },
        { x: 54, y: 66, r: 28 },
      ].map((leaf, i) => (
        <g key={i} transform={`translate(${leaf.x}, ${leaf.y}) rotate(${leaf.r})`}>
          <path
            d="M0 0 C9 -8, 25 -6, 33 0 C25 6, 9 8, 0 0 Z"
            fill={i % 2 === 0 ? '#D4A853' : '#C6943E'}
            fillOpacity="0.6"
            stroke="#A87A2F"
            strokeWidth="0.75"
          />
          <path d="M2 0 L28 0" stroke="#E8C36A" strokeWidth="0.5" strokeOpacity="0.5" />
        </g>
      ))}
      <circle cx="62" cy="14" r="4" fill="#E8C36A" stroke="#A87A2F" strokeWidth="0.75" />
      <circle cx="80" cy="84" r="3.4" fill="#D4A853" stroke="#A87A2F" strokeWidth="0.7" />
    </svg>
  );
}

/**
 * Gold-and-pearl silk bow for the envelope wax seal
 */
export function SilkPearlBow({ className = '' }) {
  return (
    <svg
      viewBox="0 0 220 150"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="goldBowLeft" x1="15" y1="35" x2="105" y2="75" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#E8C36A" />
          <stop offset="50%" stopColor="#D4A853" />
          <stop offset="100%" stopColor="#A87A2F" />
        </linearGradient>
        <linearGradient id="goldBowRight" x1="205" y1="35" x2="115" y2="75" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#E8C36A" />
          <stop offset="50%" stopColor="#D4A853" />
          <stop offset="100%" stopColor="#A87A2F" />
        </linearGradient>
        <linearGradient id="goldTail" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#A87A2F" />
          <stop offset="50%" stopColor="#C6943E" />
          <stop offset="100%" stopColor="#A87A2F" />
        </linearGradient>
        <radialGradient id="pearlGradBow" cx="35%" cy="32%" r="68%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="45%" stopColor="#F5ECD8" />
          <stop offset="85%" stopColor="#D4A853" />
          <stop offset="100%" stopColor="#A87A2F" />
        </radialGradient>
        <filter id="bowGoldShadow" x="-15%" y="-15%" width="130%" height="140%">
          <feDropShadow dx="0" dy="5" stdDeviation="5" floodColor="#000000" floodOpacity="0.35" />
        </filter>
      </defs>

      <g filter="url(#bowGoldShadow)">
        {/* Ribbon Tails */}
        <path
          d="M102 68 C86 95, 62 120, 42 140 L57 136 L65 146 C82 124, 98 98, 108 74 Z"
          fill="url(#goldTail)"
          stroke="#8B6420"
          strokeWidth="0.6"
        />
        <path
          d="M118 68 C134 95, 158 120, 178 140 L163 136 L155 146 C138 124, 122 98, 112 74 Z"
          fill="url(#goldTail)"
          stroke="#8B6420"
          strokeWidth="0.6"
        />

        {/* Bow loops */}
        <path
          d="M106 60 C72 22, 18 22, 18 56 C18 88, 72 86, 106 68 Z"
          fill="url(#goldBowLeft)"
          stroke="#8B6420"
          strokeWidth="0.7"
        />
        <path
          d="M114 60 C148 22, 202 22, 202 56 C202 88, 148 86, 114 68 Z"
          fill="url(#goldBowRight)"
          stroke="#8B6420"
          strokeWidth="0.7"
        />

        {/* Silk sheen highlights */}
        <path d="M103 63 C74 44, 38 46, 32 58" stroke="rgba(255,255,255,0.22)" strokeWidth="1.2" strokeLinecap="round" />
        <path d="M117 63 C146 44, 182 46, 188 58" stroke="rgba(255,255,255,0.22)" strokeWidth="1.2" strokeLinecap="round" />

        {/* Center knot */}
        <rect x="97" y="49" width="26" height="28" rx="9" fill="#A87A2F" stroke="#8B6420" strokeWidth="0.75" />
        <path d="M101 56 C106 54, 114 54, 119 56" stroke="rgba(255,255,255,0.2)" strokeWidth="1" strokeLinecap="round" />

        {/* Pearls */}
        {[
          [110, 62, 5.2],
          [103, 57, 3.2],
          [117, 57, 3.2],
          [104, 68, 3.0],
          [116, 68, 3.0],
          [85, 53, 2.7],
          [135, 53, 2.7],
        ].map(([cx, cy, r], idx) => (
          <circle key={idx} cx={cx} cy={cy} r={r} fill="url(#pearlGradBow)" stroke="#8B6420" strokeWidth="0.45" />
        ))}
      </g>
    </svg>
  );
}

/**
 * Gold wreath monogram for the footer
 */
export function BotanicalWreathMonogram({ className = '' }) {
  return (
    <div className={`monogram-wreath ${className}`}>
      <svg
        viewBox="0 0 220 220"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
        aria-hidden="true"
      >
        <circle cx="110" cy="110" r="82" stroke="#C6943E" strokeWidth="0.85" strokeDasharray="2 3" />
        {/* Left gold arc */}
        <path d="M104 190 C54 186, 26 144, 30 96 C34 56, 66 32, 100 30" stroke="#D4A853" strokeWidth="1.1" strokeLinecap="round" />
        {/* Right gold arc */}
        <path d="M116 190 C166 186, 194 144, 190 96 C186 56, 154 32, 120 30" stroke="#D4A853" strokeWidth="1.1" strokeLinecap="round" />

        {/* Gold leaves around wreath */}
        {[
          { x: 38, y: 140, r: -118 },
          { x: 30, y: 106, r: -88 },
          { x: 38, y: 72, r: -54 },
          { x: 62, y: 44, r: -28 },
          { x: 182, y: 140, r: -62 },
          { x: 190, y: 106, r: -92 },
          { x: 182, y: 72, r: -126 },
          { x: 158, y: 44, r: -152 },
        ].map((leaf, i) => (
          <g key={i} transform={`translate(${leaf.x}, ${leaf.y}) rotate(${leaf.r})`}>
            <path
              d="M0 0 C7 -6, 18 -5, 24 0 C18 5, 7 6, 0 0 Z"
              fill={i % 2 === 0 ? '#D4A853' : '#C6943E'}
              fillOpacity="0.7"
              stroke="#A87A2F"
              strokeWidth="0.7"
            />
          </g>
        ))}

        {/* Bottom crimson rose accent */}
        <g transform="translate(110, 188)">
          <circle cx="0" cy="0" r="11" fill="#6E1414" stroke="#A87A2F" strokeWidth="0.9" />
          <circle cx="0" cy="0" r="4" fill="url(#pearlGradCorner)" stroke="#A87A2F" strokeWidth="0.6" />
        </g>

        {/* Top pearl */}
        <circle cx="110" cy="28" r="3.6" fill="#E8C36A" stroke="#A87A2F" strokeWidth="0.8" />
        <circle cx="96" cy="31" r="2.3" fill="#D4A853" stroke="#A87A2F" strokeWidth="0.7" />
        <circle cx="124" cy="31" r="2.3" fill="#D4A853" stroke="#A87A2F" strokeWidth="0.7" />

        <defs>
          <radialGradient id="pearlGradCorner" cx="35%" cy="32%" r="68%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="40%" stopColor="#F5ECD8" />
            <stop offset="80%" stopColor="#D4A853" />
            <stop offset="100%" stopColor="#A87A2F" />
          </radialGradient>
        </defs>
      </svg>

      <div className="monogram-letters font-serif">
        <span>V</span>
        <span className="monogram-amp">&amp;</span>
        <span>G</span>
      </div>
    </div>
  );
}
