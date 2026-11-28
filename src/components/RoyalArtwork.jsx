import React from 'react';

/**
 * Ornate 3D Gold & Ruby Floral Corner
 * Features layered metallic gold petals, ruby enamel center flower, pearl stamen,
 * and delicate swirling gold filigree with diamond drops exactly like the reference image.
 */
export function RoyalCornerFloral({ className = '', flipX = false, flipY = false }) {
  const transform = `scale(${flipX ? -1 : 1}, ${flipY ? -1 : 1})`;

  return (
    <svg
      viewBox="0 0 280 280"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        {/* Rich 3D Gold Gradients */}
        <linearGradient id="goldSheen" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFF2B2" />
          <stop offset="25%" stopColor="#E5B959" />
          <stop offset="50%" stopColor="#B37C22" />
          <stop offset="75%" stopColor="#FDE69E" />
          <stop offset="100%" stopColor="#8A5A12" />
        </linearGradient>

        <linearGradient id="goldPetal" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFEAA7" />
          <stop offset="35%" stopColor="#DFB251" />
          <stop offset="70%" stopColor="#A66F1C" />
          <stop offset="100%" stopColor="#6C4509" />
        </linearGradient>

        {/* Deep Velvet Crimson / Ruby Petal Gradient */}
        <radialGradient id="rubyPetal" cx="40%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#C92A2A" />
          <stop offset="30%" stopColor="#8A0E18" />
          <stop offset="70%" stopColor="#4A050A" />
          <stop offset="100%" stopColor="#250204" />
        </radialGradient>

        {/* Lustrous Pearl Gradient */}
        <radialGradient id="pearlShine" cx="35%" cy="30%" r="65%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="50%" stopColor="#F5EFE6" />
          <stop offset="85%" stopColor="#D9C7AC" />
          <stop offset="100%" stopColor="#8A765A" />
        </radialGradient>

        {/* Faceted Diamond Gradient */}
        <linearGradient id="diamondGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="50%" stopColor="#E0F2FE" />
          <stop offset="100%" stopColor="#93C5FD" />
        </linearGradient>

        <filter id="royalGlow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="4" stdDeviation="4" floodColor="#000000" floodOpacity="0.6" />
        </filter>
      </defs>

      <g transform={`translate(140, 140) ${transform} translate(-140, -140)`} filter="url(#royalGlow)">
        {/* Ornate Swirling Filigree Vines */}
        <path
          d="M20 260 C30 200, 60 150, 150 110 C210 82, 230 40, 240 20"
          stroke="url(#goldSheen)"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <path
          d="M30 230 C70 195, 120 180, 180 170 C220 162, 250 140, 260 120"
          stroke="url(#goldSheen)"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M80 250 C110 200, 100 130, 80 80 C70 55, 60 30, 50 20"
          stroke="url(#goldSheen)"
          strokeWidth="1.8"
          strokeLinecap="round"
        />

        {/* Delicate spiral tendrils */}
        <path d="M190 70 C205 60, 218 62, 215 75 C212 85, 198 84, 196 76" stroke="url(#goldSheen)" strokeWidth="1.2" fill="none" />
        <path d="M120 125 C132 115, 142 118, 140 128 C138 136, 126 135, 124 128" stroke="url(#goldSheen)" strokeWidth="1.2" fill="none" />
        <path d="M65 180 C50 170, 42 178, 48 188 C54 196, 64 192, 62 184" stroke="url(#goldSheen)" strokeWidth="1.2" fill="none" />

        {/* Carved Gold Leaves along branches */}
        {[
          { x: 170, y: 55, r: -35, s: 1.1 },
          { x: 195, y: 40, r: -45, s: 0.9 },
          { x: 220, y: 25, r: -30, s: 0.8 },
          { x: 130, y: 85, r: -40, s: 1.2 },
          { x: 155, y: 72, r: -20, s: 1.0 },
          { x: 185, y: 155, r: 15, s: 1.1 },
          { x: 215, y: 145, r: -10, s: 0.95 },
          { x: 245, y: 130, r: -25, s: 0.85 },
          { x: 70, y: 65, r: -75, s: 1.0 },
          { x: 55, y: 40, r: -85, s: 0.85 },
          { x: 95, y: 140, r: -50, s: 1.05 },
          { x: 125, y: 165, r: 25, s: 0.95 },
        ].map((leaf, i) => (
          <g key={i} transform={`translate(${leaf.x}, ${leaf.y}) rotate(${leaf.r}) scale(${leaf.s})`}>
            {/* Scalloped / serrated gold leaf */}
            <path
              d="M0 0 C12 -12, 28 -8, 38 0 C28 8, 12 12, 0 0 Z"
              fill="url(#goldPetal)"
              stroke="#6C4509"
              strokeWidth="0.8"
            />
            {/* Midrib and veins */}
            <path d="M2 0 L34 0" stroke="#FFF2B2" strokeWidth="0.9" strokeLinecap="round" />
            <path d="M12 -3 L16 0 M22 -4 L26 0 M12 3 L16 0 M22 4 L26 0" stroke="#5A3A05" strokeWidth="0.6" />
          </g>
        ))}

        {/* Small Pearl Sprays */}
        {[
          [165, 30, 3.5], [180, 20, 2.8], [150, 42, 2.6],
          [235, 115, 3.5], [250, 105, 2.8],
          [45, 55, 3.5], [35, 70, 2.8],
          [110, 110, 3.2], [140, 150, 3.0]
        ].map(([cx, cy, r], i) => (
          <circle key={i} cx={cx} cy={cy} r={r} fill="url(#pearlShine)" stroke="#8A765A" strokeWidth="0.5" />
        ))}

        {/* Secondary Gold Flower (Top Right of Corner Cluster) */}
        <g transform="translate(130, 150)">
          {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => (
            <path
              key={i}
              d="M0 0 C-9 -22, 9 -22, 0 0 Z"
              fill="url(#goldPetal)"
              stroke="#5A3A05"
              strokeWidth="0.6"
              transform={`rotate(${angle})`}
            />
          ))}
          {[22.5, 67.5, 112.5, 157.5, 202.5, 247.5, 292.5, 337.5].map((angle, i) => (
            <path
              key={`in-${i}`}
              d="M0 0 C-6 -15, 6 -15, 0 0 Z"
              fill="url(#goldSheen)"
              stroke="#7A4D07"
              strokeWidth="0.5"
              transform={`rotate(${angle})`}
            />
          ))}
          <circle cx="0" cy="0" r="5" fill="url(#pearlShine)" stroke="#7A4D07" strokeWidth="0.6" />
        </g>

        {/* PRIMARY FOCAL FLOWER: Ornate Deep Ruby & Gold Lotus/Peony */}
        <g transform="translate(75, 205)">
          {/* Gold scalloped back leaves */}
          {[0, 36, 72, 108, 144, 180, 216, 252, 288, 324].map((angle, i) => (
            <path
              key={`g-${i}`}
              d="M0 0 C-12 -38, 12 -38, 0 0 Z"
              fill="url(#goldPetal)"
              stroke="#4D2E04"
              strokeWidth="0.8"
              transform={`rotate(${angle})`}
            />
          ))}

          {/* Deep Velvet Ruby Primary Petals (Layer 1) */}
          {[18, 54, 90, 126, 162, 198, 234, 270, 306, 342].map((angle, i) => (
            <g key={`r1-${i}`} transform={`rotate(${angle})`}>
              <path
                d="M0 0 C-18 -32, -10 -36, 0 -34 C10 -36, 18 -32, 0 0 Z"
                fill="url(#rubyPetal)"
                stroke="#FFEAA7"
                strokeWidth="0.8"
              />
              {/* Petal gold ridge vein */}
              <path d="M0 -5 L0 -30" stroke="#DFB251" strokeWidth="0.7" strokeOpacity="0.8" />
            </g>
          ))}

          {/* Inner Ruby Layer (Layer 2) */}
          {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => (
            <path
              key={`r2-${i}`}
              d="M0 0 C-12 -22, -6 -26, 0 -24 C6 -26, 12 -22, 0 0 Z"
              fill="url(#rubyPetal)"
              stroke="#DFB251"
              strokeWidth="0.6"
              transform={`rotate(${angle})`}
            />
          ))}

          {/* Center Pearl & Stamen Ring */}
          {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((angle, i) => (
            <circle
              key={`pearl-${i}`}
              cx="0"
              cy="-11"
              r="2.2"
              fill="url(#pearlShine)"
              stroke="#6C4509"
              strokeWidth="0.4"
              transform={`rotate(${angle})`}
            />
          ))}
          {/* Core Large Lustrous Pearl */}
          <circle cx="0" cy="0" r="7.5" fill="url(#pearlShine)" stroke="#A66F1C" strokeWidth="0.9" />
          <circle cx="-2.5" cy="-2.5" r="2.5" fill="#FFFFFF" fillOpacity="0.8" />
        </g>
      </g>
    </svg>
  );
}

/**
 * Top Floral Arch Centerpiece (Ruby Flower flanked by two Gold Flowers and Filigree)
 * Exactly mirrors the ornate top crest in the user's reference image!
 */
export function RoyalTopCenterpiece({ className = '' }) {
  return (
    <svg
      viewBox="0 0 520 180"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="goldSheenC" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFF2B2" />
          <stop offset="25%" stopColor="#E5B959" />
          <stop offset="50%" stopColor="#B37C22" />
          <stop offset="75%" stopColor="#FDE69E" />
          <stop offset="100%" stopColor="#8A5A12" />
        </linearGradient>
        <linearGradient id="goldPetalC" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFEAA7" />
          <stop offset="40%" stopColor="#DFB251" />
          <stop offset="80%" stopColor="#A66F1C" />
          <stop offset="100%" stopColor="#5A3A05" />
        </linearGradient>
        <radialGradient id="rubyPetalC" cx="40%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#C92A2A" />
          <stop offset="35%" stopColor="#8A0E18" />
          <stop offset="75%" stopColor="#4A050A" />
          <stop offset="100%" stopColor="#250204" />
        </radialGradient>
        <radialGradient id="pearlShineC" cx="35%" cy="30%" r="65%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="50%" stopColor="#F5EFE6" />
          <stop offset="85%" stopColor="#D9C7AC" />
          <stop offset="100%" stopColor="#8A765A" />
        </radialGradient>
      </defs>

      {/* Sweeping filigree branches to left and right */}
      <path
        d="M260 90 C200 90, 140 60, 90 70 C60 76, 40 95, 30 110"
        stroke="url(#goldSheenC)"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M260 90 C320 90, 380 60, 430 70 C460 76, 480 95, 490 110"
        stroke="url(#goldSheenC)"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      {/* Delicate scroll curls */}
      <path d="M40 100 C30 110, 20 105, 24 95 C28 85, 42 88, 44 98" stroke="url(#goldSheenC)" strokeWidth="1.2" fill="none" />
      <path d="M480 100 C490 110, 500 105, 496 95 C492 85, 478 88, 476 98" stroke="url(#goldSheenC)" strokeWidth="1.2" fill="none" />

      {/* Gold leaves along branches */}
      {[
        { x: 195, y: 78, r: -35, s: 1.1 },
        { x: 160, y: 68, r: -20, s: 1.0 },
        { x: 125, y: 64, r: -40, s: 0.9 },
        { x: 85, y: 75, r: -60, s: 0.8 },
        { x: 325, y: 78, r: 35, s: 1.1 },
        { x: 360, y: 68, r: 20, s: 1.0 },
        { x: 395, y: 64, r: 40, s: 0.9 },
        { x: 435, y: 75, r: 60, s: 0.8 },
      ].map((leaf, i) => (
        <g key={i} transform={`translate(${leaf.x}, ${leaf.y}) rotate(${leaf.r}) scale(${leaf.s})`}>
          <path d="M0 0 C10 -10, 26 -6, 34 0 C26 6, 10 10, 0 0 Z" fill="url(#goldPetalC)" stroke="#5A3A05" strokeWidth="0.7" />
          <path d="M2 0 L30 0" stroke="#FFF2B2" strokeWidth="0.8" />
        </g>
      ))}

      {/* Tiny pearls around branches */}
      {[
        [150, 52, 3], [120, 50, 2.5], [80, 62, 3],
        [370, 52, 3], [400, 50, 2.5], [440, 62, 3],
        [220, 40, 3.5], [300, 40, 3.5]
      ].map(([cx, cy, r], i) => (
        <circle key={i} cx={cx} cy={cy} r={r} fill="url(#pearlShineC)" stroke="#6C4509" strokeWidth="0.5" />
      ))}

      {/* Left Golden Flower */}
      <g transform="translate(205, 85)">
        {[0, 60, 120, 180, 240, 300].map((a, i) => (
          <ellipse key={i} cx="0" cy="-16" rx="8" ry="16" fill="url(#goldPetalC)" stroke="#5A3A05" strokeWidth="0.7" transform={`rotate(${a})`} />
        ))}
        {[30, 90, 150, 210, 270, 330].map((a, i) => (
          <ellipse key={i} cx="0" cy="-10" rx="5.5" ry="10" fill="url(#goldSheenC)" stroke="#7A4D07" strokeWidth="0.6" transform={`rotate(${a})`} />
        ))}
        <circle cx="0" cy="0" r="5" fill="url(#pearlShineC)" stroke="#5A3A05" strokeWidth="0.7" />
      </g>

      {/* Right Golden Flower */}
      <g transform="translate(315, 85)">
        {[0, 60, 120, 180, 240, 300].map((a, i) => (
          <ellipse key={i} cx="0" cy="-16" rx="8" ry="16" fill="url(#goldPetalC)" stroke="#5A3A05" strokeWidth="0.7" transform={`rotate(${a})`} />
        ))}
        {[30, 90, 150, 210, 270, 330].map((a, i) => (
          <ellipse key={i} cx="0" cy="-10" rx="5.5" ry="10" fill="url(#goldSheenC)" stroke="#7A4D07" strokeWidth="0.6" transform={`rotate(${a})`} />
        ))}
        <circle cx="0" cy="0" r="5" fill="url(#pearlShineC)" stroke="#5A3A05" strokeWidth="0.7" />
      </g>

      {/* CENTERPIECE: Grand Ruby Blossom */}
      <g transform="translate(260, 85)">
        {/* Outermost gold leaf crown */}
        {[0, 36, 72, 108, 144, 180, 216, 252, 288, 324].map((a, i) => (
          <path key={`gb-${i}`} d="M0 0 C-10 -36, 10 -36, 0 0 Z" fill="url(#goldPetalC)" stroke="#5A3A05" strokeWidth="0.7" transform={`rotate(${a})`} />
        ))}

        {/* Ruby petals with gold edge trim */}
        {[18, 54, 90, 126, 162, 198, 234, 270, 306, 342].map((a, i) => (
          <path
            key={`rb-${i}`}
            d="M0 0 C-16 -30, -8 -34, 0 -32 C8 -34, 16 -30, 0 0 Z"
            fill="url(#rubyPetalC)"
            stroke="#FFEAA7"
            strokeWidth="0.8"
            transform={`rotate(${a})`}
          />
        ))}

        {/* Inner ruby petals */}
        {[0, 45, 90, 135, 180, 225, 270, 315].map((a, i) => (
          <path
            key={`ir-${i}`}
            d="M0 0 C-10 -20, -5 -24, 0 -22 C5 -24, 10 -20, 0 0 Z"
            fill="url(#rubyPetalC)"
            stroke="#DFB251"
            strokeWidth="0.6"
            transform={`rotate(${a})`}
          />
        ))}

        {/* Pearl stamen circle */}
        {[0, 40, 80, 120, 160, 200, 240, 280, 320].map((a, i) => (
          <circle key={i} cx="0" cy="-10" r="2.2" fill="url(#pearlShineC)" stroke="#5A3A05" strokeWidth="0.4" transform={`rotate(${a})`} />
        ))}
        {/* Center Giant Pearl */}
        <circle cx="0" cy="0" r="7.5" fill="url(#pearlShineC)" stroke="#B37C22" strokeWidth="0.9" />
        <circle cx="-2.5" cy="-2.5" r="2.5" fill="#FFFFFF" fillOpacity="0.8" />
      </g>
    </svg>
  );
}

/**
 * Ornate Diamond Brooch Divider
 * Found at the top and bottom center borders of the reference design.
 */
export function RoyalDiamondBrooch({ className = '' }) {
  return (
    <svg
      viewBox="0 0 120 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="broochGold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFF2B2" />
          <stop offset="50%" stopColor="#D4A853" />
          <stop offset="100%" stopColor="#7A4D07" />
        </linearGradient>
        <radialGradient id="broochPearl" cx="35%" cy="30%" r="65%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="60%" stopColor="#F5EFE6" />
          <stop offset="100%" stopColor="#A88B66" />
        </radialGradient>
      </defs>

      {/* Gold horizontal connectors */}
      <path d="M10 20 L45 20 M75 20 L110 20" stroke="url(#broochGold)" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="25" cy="20" r="2.5" fill="url(#broochPearl)" stroke="#7A4D07" strokeWidth="0.5" />
      <circle cx="95" cy="20" r="2.5" fill="url(#broochPearl)" stroke="#7A4D07" strokeWidth="0.5" />

      {/* Ornate Diamond Filigree Center */}
      <path d="M60 4 L74 20 L60 36 L46 20 Z" fill="url(#broochGold)" stroke="#FFF2B2" strokeWidth="0.8" />
      <path d="M60 8 L70 20 L60 32 L50 20 Z" fill="#250505" stroke="#DFB251" strokeWidth="0.6" />
      {/* Sparkling diamond stone */}
      <polygon points="60,11 67,20 60,29 53,20" fill="#FFFFFF" fillOpacity="0.9" />
      <polygon points="60,14 64,20 60,26 56,20" fill="#BAE6FD" />
    </svg>
  );
}

/**
 * Royal Gold Monogram Wax Seal with Olive / Laurel Wings
 * Matches the center seal with initials in the user's envelope image!
 */
export function RoyalMonogramSeal({ monogram = 'V & G', className = '' }) {
  return (
    <svg
      viewBox="0 0 240 160"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="sealGoldLight" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFF9D6" />
          <stop offset="30%" stopColor="#E5B959" />
          <stop offset="70%" stopColor="#A66F1C" />
          <stop offset="100%" stopColor="#5A3A05" />
        </linearGradient>

        <radialGradient id="sealRadial" cx="38%" cy="32%" r="68%">
          <stop offset="0%" stopColor="#FFF2B2" />
          <stop offset="40%" stopColor="#DFB251" />
          <stop offset="75%" stopColor="#A66F1C" />
          <stop offset="100%" stopColor="#523204" />
        </radialGradient>

        <filter id="sealShadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="8" stdDeviation="6" floodColor="#000000" floodOpacity="0.75" />
        </filter>
      </defs>

      <g filter="url(#sealShadow)">
        {/* Left Winged Gold Foliage */}
        <g transform="translate(68, 80)">
          <path d="M0 0 C-25 -5, -45 -15, -60 -30" stroke="url(#sealGoldLight)" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M0 0 C-30 5, -50 15, -62 30" stroke="url(#sealGoldLight)" strokeWidth="1.8" strokeLinecap="round" />
          {/* Wing leaves */}
          {[
            { x: -20, y: -8, r: -40, s: 0.9 },
            { x: -40, y: -18, r: -50, s: 0.8 },
            { x: -55, y: -28, r: -60, s: 0.7 },
            { x: -22, y: 7, r: 35, s: 0.9 },
            { x: -42, y: 17, r: 45, s: 0.8 },
            { x: -58, y: 28, r: 55, s: 0.7 },
            { x: -35, y: -2, r: 0, s: 0.9 },
          ].map((l, i) => (
            <path
              key={`lw-${i}`}
              d="M0 0 C8 -8, 20 -5, 26 0 C20 5, 8 8, 0 0 Z"
              fill="url(#sealGoldLight)"
              stroke="#5A3A05"
              strokeWidth="0.6"
              transform={`translate(${l.x}, ${l.y}) rotate(${l.r}) scale(${l.s})`}
            />
          ))}
          {/* Pearl accents */}
          <circle cx="-32" cy="-14" r="2.2" fill="#FFFFFF" stroke="#5A3A05" strokeWidth="0.4" />
          <circle cx="-34" cy="14" r="2.2" fill="#FFFFFF" stroke="#5A3A05" strokeWidth="0.4" />
        </g>

        {/* Right Winged Gold Foliage */}
        <g transform="translate(172, 80) scale(-1, 1)">
          <path d="M0 0 C-25 -5, -45 -15, -60 -30" stroke="url(#sealGoldLight)" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M0 0 C-30 5, -50 15, -62 30" stroke="url(#sealGoldLight)" strokeWidth="1.8" strokeLinecap="round" />
          {[
            { x: -20, y: -8, r: -40, s: 0.9 },
            { x: -40, y: -18, r: -50, s: 0.8 },
            { x: -55, y: -28, r: -60, s: 0.7 },
            { x: -22, y: 7, r: 35, s: 0.9 },
            { x: -42, y: 17, r: 45, s: 0.8 },
            { x: -58, y: 28, r: 55, s: 0.7 },
            { x: -35, y: -2, r: 0, s: 0.9 },
          ].map((l, i) => (
            <path
              key={`rw-${i}`}
              d="M0 0 C8 -8, 20 -5, 26 0 C20 5, 8 8, 0 0 Z"
              fill="url(#sealGoldLight)"
              stroke="#5A3A05"
              strokeWidth="0.6"
              transform={`translate(${l.x}, ${l.y}) rotate(${l.r}) scale(${l.s})`}
            />
          ))}
          <circle cx="-32" cy="-14" r="2.2" fill="#FFFFFF" stroke="#5A3A05" strokeWidth="0.4" />
          <circle cx="-34" cy="14" r="2.2" fill="#FFFFFF" stroke="#5A3A05" strokeWidth="0.4" />
        </g>

        {/* Outer Sculpted Gold Seal Crest */}
        <g transform="translate(120, 80)">
          {/* Melted wax rim scallops */}
          <path
            d="M-42 0 C-44 -22, -26 -42, 0 -44 C26 -42, 44 -22, 42 0 C44 24, 24 44, 0 42 C-24 44, -44 24, -42 0 Z"
            fill="url(#sealRadial)"
            stroke="#FFF9D6"
            strokeWidth="2"
          />
          {/* Inner ring */}
          <circle cx="0" cy="0" r="33" fill="#2E0A0A" stroke="url(#sealGoldLight)" strokeWidth="1.8" />
          <circle cx="0" cy="0" r="29" fill="none" stroke="#DFB251" strokeWidth="0.8" strokeDasharray="2 3" />

          {/* Crown fleur ornament above text */}
          <path d="M0 -18 L3 -13 L-3 -13 Z M-6 -15 L-3 -11 L-9 -11 Z M6 -15 L9 -11 L3 -11 Z" fill="#FFEAA7" />

          {/* Monogram Letters */}
          <text
            x="0"
            y="7"
            textAnchor="middle"
            dominantBaseline="middle"
            fontFamily="Cormorant Garamond, serif"
            fontSize="21"
            fontWeight="500"
            letterSpacing="1.5"
            fill="url(#sealGoldLight)"
            filter="drop-shadow(0 1px 2px rgba(0,0,0,0.8))"
          >
            {monogram}
          </text>

          {/* Tiny bottom scroll accent */}
          <path d="M-10 18 C-5 16, 5 16, 10 18" stroke="#DFB251" strokeWidth="0.8" strokeLinecap="round" />
        </g>
      </g>
    </svg>
  );
}

/**
 * 3D Falling / Floating Gold Rose Petals
 * Simulates the drifting golden petals seen in the user's reference video!
 */
export function FallingGoldPetals() {
  return (
    <div className="falling-petals-container" aria-hidden="true">
      {[
        { left: '12%', delay: '0s', dur: '11s', size: 36, rot: 15 },
        { left: '28%', delay: '2.5s', dur: '13s', size: 44, rot: -25 },
        { left: '48%', delay: '5s', dur: '12s', size: 32, rot: 40 },
        { left: '68%', delay: '1s', dur: '14s', size: 48, rot: -15 },
        { left: '85%', delay: '3.8s', dur: '10.5s', size: 38, rot: 30 },
        { left: '20%', delay: '7s', dur: '15s', size: 40, rot: -35 },
        { left: '75%', delay: '8.5s', dur: '12.5s', size: 34, rot: 20 },
      ].map((p, i) => (
        <div
          key={i}
          className="falling-petal"
          style={{
            left: p.left,
            animationDelay: p.delay,
            animationDuration: p.dur,
            width: `${p.size}px`,
            height: `${p.size * 1.3}px`,
          }}
        >
          <svg viewBox="0 0 50 65" fill="none" style={{ transform: `rotate(${p.rot}deg)` }}>
            <defs>
              <linearGradient id={`goldPetalGrad-${i}`} x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FFF7CC" />
                <stop offset="35%" stopColor="#E5B959" />
                <stop offset="75%" stopColor="#A66F1C" />
                <stop offset="100%" stopColor="#6C4509" />
              </linearGradient>
            </defs>
            <path
              d="M25 0 C40 10, 52 35, 42 55 C32 70, 15 65, 5 52 C-5 38, 8 12, 25 0 Z"
              fill={`url(#goldPetalGrad-${i})`}
              filter="drop-shadow(0 6px 8px rgba(0,0,0,0.5))"
            />
            {/* Center vein sheen */}
            <path d="M25 5 C28 25, 26 45, 23 58" stroke="rgba(255,255,255,0.4)" strokeWidth="1.2" strokeLinecap="round" />
          </svg>
        </div>
      ))}
    </div>
  );
}
