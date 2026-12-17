import React from 'react';

interface FreehandGlyph {
  char: string;
  x: number;
  y: number;
  rotate: number;
  size: number;
  tone: string;
  opacity?: number;
  underline?: boolean;
}

// Densely packed, asymmetrical positions across a 440x440 pattern (scaled 0.88x for tight WhatsApp weave)
const FREEHAND_GLYPHS: FreehandGlyph[] = [
  { char: 'अ', x: 24, y: 34, rotate: -24, size: 26, tone: 'text-[#C2410C] dark:text-amber-400', underline: true },
  { char: 'த', x: 108, y: 24, rotate: 19, size: 21, tone: 'text-[#1E3A8A] dark:text-sky-400' },
  { char: 'অ', x: 198, y: 42, rotate: -14, size: 24, tone: 'text-[#15803D] dark:text-emerald-400' },
  { char: 'తె', x: 294, y: 28, rotate: 26, size: 19, tone: 'text-[#B45309] dark:text-amber-300', underline: true },
  { char: 'ગુ', x: 386, y: 46, rotate: -27, size: 23, tone: 'text-[#0F766E] dark:text-cyan-400' },

  { char: '₹', x: 64, y: 78, rotate: 14, size: 25, tone: 'text-[#15803D] dark:text-emerald-400' },
  { char: 'ಕ', x: 156, y: 84, rotate: -21, size: 19, tone: 'text-[#C2410C] dark:text-rose-400' },
  { char: 'മ', x: 248, y: 76, rotate: 29, size: 26, tone: 'text-[#1E3A8A] dark:text-sky-300', underline: true },
  { char: 'ਪ', x: 342, y: 92, rotate: -17, size: 22, tone: 'text-[#0F766E] dark:text-cyan-300' },
  { char: 'ଓ', x: 418, y: 112, rotate: 22, size: 20, tone: 'text-[#3D2E1E] dark:text-slate-300' },

  { char: 'ا', x: 34, y: 138, rotate: 17, size: 24, tone: 'text-[#1E3A8A] dark:text-sky-400' },
  { char: 'ꯃ', x: 124, y: 148, rotate: -28, size: 20, tone: 'text-[#C2410C] dark:text-amber-400' },
  { char: 'ᱥ', x: 214, y: 132, rotate: 11, size: 23, tone: 'text-[#15803D] dark:text-emerald-400' },
  { char: 'ॐ', x: 304, y: 146, rotate: -19, size: 25, tone: 'text-[#D97706] dark:text-amber-300' },
  { char: 'ழ', x: 398, y: 174, rotate: 25, size: 22, tone: 'text-[#C2410C] dark:text-rose-400', underline: true },

  { char: 'क', x: 78, y: 196, rotate: -15, size: 26, tone: 'text-[#0F766E] dark:text-cyan-400' },
  { char: 'ख', x: 172, y: 206, rotate: 24, size: 18, tone: 'text-[#3D2E1E] dark:text-slate-300' },
  { char: 'ব', x: 266, y: 192, rotate: -26, size: 23, tone: 'text-[#15803D] dark:text-emerald-400' },
  { char: 'आ', x: 356, y: 214, rotate: 16, size: 21, tone: 'text-[#1E3A8A] dark:text-sky-400' },
  { char: 'ش', x: 22, y: 248, rotate: -22, size: 22, tone: 'text-[#B45309] dark:text-amber-300' },

  { char: 'ಅ', x: 116, y: 262, rotate: 28, size: 24, tone: 'text-[#0F766E] dark:text-cyan-400', underline: true },
  { char: 'క', x: 212, y: 252, rotate: -12, size: 20, tone: 'text-[#C2410C] dark:text-rose-400' },
  { char: 'આ', x: 302, y: 268, rotate: 18, size: 25, tone: 'text-[#3D2E1E] dark:text-slate-300' },
  { char: 'ਸ', x: 406, y: 282, rotate: -25, size: 20, tone: 'text-[#15803D] dark:text-emerald-400' },

  { char: 'ण', x: 64, y: 318, rotate: 21, size: 22, tone: 'text-[#C2410C] dark:text-amber-400' },
  { char: 'എ', x: 156, y: 332, rotate: -18, size: 23, tone: 'text-[#1E3A8A] dark:text-sky-300' },
  { char: 'ଆ', x: 254, y: 318, rotate: 15, size: 21, tone: 'text-[#B45309] dark:text-amber-300' },
  { char: 'A', x: 348, y: 338, rotate: -27, size: 22, tone: 'text-[#0F766E] dark:text-cyan-400' },

  { char: 'म', x: 422, y: 364, rotate: 19, size: 22, tone: 'text-[#C2410C] dark:text-amber-400' },
  { char: 'அ', x: 18, y: 382, rotate: -14, size: 20, tone: 'text-[#3D2E1E] dark:text-slate-300' },
  { char: 'न', x: 108, y: 396, rotate: 23, size: 20, tone: 'text-[#15803D] dark:text-emerald-400' },
  { char: 'দ', x: 206, y: 388, rotate: -21, size: 22, tone: 'text-[#1E3A8A] dark:text-sky-400' },
  { char: '₹', x: 308, y: 402, rotate: -16, size: 20, tone: 'text-[#15803D] dark:text-emerald-400' },

  // Extra close-knit regional letters & words filling interstitial spaces
  { char: 'भारत', x: 96, y: 112, rotate: -9, size: 13, tone: 'text-[#C2410C] dark:text-amber-300', underline: true },
  { char: 'சேவை', x: 256, y: 152, rotate: 13, size: 12, tone: 'text-[#1E3A8A] dark:text-sky-300' },
  { char: 'সেতু', x: 162, y: 294, rotate: -11, size: 13, tone: 'text-[#0F766E] dark:text-cyan-300' },
  { char: 'घ', x: 54, y: 164, rotate: 27, size: 17, tone: 'text-[#B45309] dark:text-amber-300' },
  { char: 'ஞ', x: 148, y: 44, rotate: -29, size: 18, tone: 'text-[#0F766E] dark:text-cyan-300' },
  { char: 'ঝ', x: 244, y: 24, rotate: 18, size: 18, tone: 'text-[#C2410C] dark:text-rose-400' },
  { char: 'భ', x: 344, y: 48, rotate: -15, size: 17, tone: 'text-[#1E3A8A] dark:text-sky-400' },
  { char: 'ણ', x: 422, y: 66, rotate: 24, size: 17, tone: 'text-[#15803D] dark:text-emerald-400' },
  { char: 'ಳ', x: 288, y: 108, rotate: -23, size: 18, tone: 'text-[#C2410C] dark:text-amber-400' },
  { char: 'ജ', x: 378, y: 136, rotate: 14, size: 18, tone: 'text-[#1E3A8A] dark:text-sky-300' },
  { char: 'ਗ', x: 142, y: 182, rotate: -16, size: 17, tone: 'text-[#15803D] dark:text-emerald-400' },
  { char: 'ଶ', x: 238, y: 228, rotate: 21, size: 18, tone: 'text-[#B45309] dark:text-amber-300' },
  { char: 'ب', x: 334, y: 242, rotate: -19, size: 19, tone: 'text-[#0F766E] dark:text-cyan-400' },
  { char: 'ꯍ', x: 424, y: 234, rotate: 16, size: 17, tone: 'text-[#C2410C] dark:text-rose-400' },
  { char: 'ᱚ', x: 52, y: 286, rotate: -13, size: 18, tone: 'text-[#1E3A8A] dark:text-sky-400' },
  { char: 'ई', x: 134, y: 364, rotate: 25, size: 18, tone: 'text-[#C2410C] dark:text-amber-400' },
  { char: 'উ', x: 266, y: 364, rotate: -24, size: 18, tone: 'text-[#0F766E] dark:text-cyan-300' },
  { char: 'ஒ', x: 382, y: 396, rotate: 15, size: 18, tone: 'text-[#B45309] dark:text-amber-300' },
  { char: 'य', x: 58, y: 422, rotate: -21, size: 19, tone: 'text-[#1E3A8A] dark:text-sky-400' },
  { char: 'च', x: 162, y: 426, rotate: 18, size: 18, tone: 'text-[#C2410C] dark:text-rose-400' },
  { char: 'ਟ', x: 258, y: 424, rotate: -16, size: 18, tone: 'text-[#15803D] dark:text-emerald-400' },
  { char: 'د', x: 356, y: 426, rotate: 22, size: 18, tone: 'text-[#3D2E1E] dark:text-slate-300' }
];

/**
 * Tightly-woven, asymmetrical WhatsApp-style Indian cultural & multilingual doodle wallpaper.
 * Closely packed freehand aksharas and sketches with zero grids or geometric framing.
 */
export const IndicDoodleWallpaper: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden opacity-[0.54] dark:opacity-[0.42]"
    >
      <svg
        className="h-full w-full text-[#3D2E1E] dark:text-slate-300"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id="india-organic-doodle"
            width="440"
            height="440"
            patternUnits="userSpaceOnUse"
            patternTransform="scale(0.88)"
          >
            {/* 1. Tightly scattered freehand Indian script aksharas */}
            {FREEHAND_GLYPHS.map((g, idx) => (
              <g
                key={`${g.char}-${idx}`}
                transform={`translate(${g.x}, ${g.y}) rotate(${g.rotate})`}
                className={g.tone}
                opacity={g.opacity ?? 0.95}
              >
                <text
                  x="0"
                  y="0"
                  textAnchor="middle"
                  fontSize={g.size}
                  fontWeight="800"
                  fill="currentColor"
                >
                  {g.char}
                </text>
                {g.underline && (
                  <path
                    d="M-13 5q6.5-3.5 13 0t13-1"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.9"
                    strokeLinecap="round"
                  />
                )}
              </g>
            ))}

            {/* 2. Closely-spaced freehand doodles packed between letters */}

            {/* Crooked chai kulhad */}
            <g transform="translate(56, 22) rotate(13)" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
              <path d="M2 12c6 1 11 0 16-1l-2.5 14c-3.5 1-8.5 1-11-1z" />
              <path d="M6 8c-2-2.5 2-4.5-1-7.5M11 7c-2-2.5 2.5-5 0-7.5M16 8c-2-2.5 2-4.5 0-7" />
            </g>

            {/* Flying paper airplane */}
            <g transform="translate(152, 46) rotate(-17)" className="text-[#1E3A8A] dark:text-sky-400" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
              <path d="M2 11L24 2l-6 18-5-6-11-3z" />
              <path d="M24 2L13 14v6l3-3" />
              <path d="M-16 18c6 3 11-4 17-2" strokeDasharray="2.5 3.5" />
            </g>

            {/* Patang kite */}
            <g transform="translate(248, 34) rotate(26)" className="text-[#C2410C] dark:text-rose-400" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 1l10 9-9 13L2 12z" />
              <path d="M12 1l1 22M2 12c6 3 14 2 20-2" />
              <path d="M13 23l-3 5 6 1-3-6" />
              <path d="M12 29c-5 3 5 6-2 10" />
            </g>

            {/* Musical notes */}
            <g transform="translate(332, 16) rotate(-19)" className="text-[#0F766E] dark:text-cyan-400" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M8 20V6l12-3v14" />
              <ellipse cx="5.5" cy="21" rx="3.5" ry="2.5" fill="currentColor" />
              <ellipse cx="17.5" cy="18" rx="3.5" ry="2.5" fill="currentColor" />
            </g>

            {/* Clay diya lamp */}
            <g transform="translate(406, 14) rotate(11)" className="text-[#D97706] dark:text-amber-300" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
              <path d="M1 14c2 5 7 7 12 6.5s10-3.5 11-7.5c-7.5 1.5-15.5 1.5-23 1z" />
              <path d="M12 11c-1-3.5 1.5-6.5 2.5-7.5 1.5 1.5 3 5 1.5 7.5s-3 1.5-4 0z" />
              <path d="M7 6l-2-2.5M19 6l2-2.5" />
            </g>

            {/* Swaying wheat stalk */}
            <g transform="translate(14, 74) rotate(-21)" className="text-[#15803D] dark:text-emerald-400" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round">
              <path d="M12 30c-2-9 1-18 3-26" />
              <path d="M13 9c-4-1.5-6-5-4-7.5 3.5 1 5 4 4 7.5zM14 9c4-1 6.5-3.5 5.5-6.5-3 0-5 3-5.5 6.5z" />
              <path d="M12 17c-4-1.5-6-5-4-7.5 3.5 1 5 4 4 7.5zM13 17c4-1 6.5-3.5 5.5-6.5-3 0-5 3-5.5 6.5z" />
            </g>

            {/* Sketchy paisley */}
            <g transform="translate(116, 72) rotate(24)" className="text-[#C2410C] dark:text-amber-400" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round">
              <path d="M13 2c7 1.5 11 8 8.5 16-2.5 7.5-10 10-15 6.5-5-3.5-4-10 1-14 3.5-3 2.5-7.5 5.5-8.5z" />
              <path d="M10 14c1.5-2.5 5-1.5 5 1s-3.5 4-5 1" />
            </g>

            {/* Open fluttering book */}
            <g transform="translate(202, 74) rotate(-14)" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
              <path d="M2 6c5-1 8 1.5 11 4 2.5-3.5 6.5-5 11.5-4v15c-5-1-9 1-11.5 3.5-2.5-2.5-6.5-4-11-3.5z" />
              <path d="M13 10v14" />
            </g>

            {/* Umbrella */}
            <g transform="translate(292, 62) rotate(16)" className="text-[#1E3A8A] dark:text-sky-400" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round">
              <path d="M2 13c1.5-7.5 8-11.5 14-10.5 6.5 1 11 5 11.5 11.5-4-1.5-7.5-1-9 0-2.5-1.5-5-1.5-7.5 0-3-1.5-6-1.5-9-1z" />
              <path d="M15 2.5v20c0 2.5-3 3-5 1" />
            </g>

            {/* Quirky smiling sun */}
            <g transform="translate(376, 82) rotate(-18)" className="text-[#D97706] dark:text-amber-300" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
              <path d="M13 7c4 0 7 3 6.5 7.5s-4 6.5-8 5.5-6-4-5-8 3-5 6.5-5z" />
              <path d="M13 1v3M13 22v3M2 13h3M22 13h3M5 5l2 2M19 19l2 2M21 5l-2 2M7 19l-2 2" />
              <circle cx="10.5" cy="12" r="0.8" fill="currentColor" />
              <circle cx="15.5" cy="12" r="0.8" fill="currentColor" />
              <path d="M10.5 15c1.5 1.5 3.5 1.5 5 0" strokeWidth="1.4" />
            </g>

            {/* Crooked bicycle */}
            <g transform="translate(66, 134) rotate(-11)" className="text-[#0F766E] dark:text-cyan-400" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="6" cy="17" r="5" />
              <circle cx="24" cy="16" r="5" />
              <path d="M6 17l6.5-8h8l3.5 7M12.5 9l1.5 8h-8M19.5 6h3.5M11 7h4" />
            </g>

            {/* Freehand lotus */}
            <g transform="translate(168, 128) rotate(14)" className="text-[#C2410C] dark:text-rose-400" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
              <path d="M13 22c-4-4-5-9-3.5-13 1.5-2.5 3.5-4 4-6 1.5 2.5 4 5 4 8 0 4-1.5 7.5-4.5 11z" />
              <path d="M13 22c-6-1.5-10-5-11-10 3.5-1 6.5 1 9 4M13 22c6.5-1 11-4 11.5-9-3.5-1-6.5 1-9 4" />
            </g>

            {/* Megaphone */}
            <g transform="translate(262, 114) rotate(-22)" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
              <path d="M2 11l15-6.5 1 15-15-4z" />
              <path d="M7 16l1.5 6.5 3-1-1.5-5M21 7.5l3-1.5M22 12h4M21 16l3 1.5" />
            </g>

            {/* Dholak drum */}
            <g transform="translate(342, 134) rotate(19)" className="text-[#B45309] dark:text-amber-300" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round">
              <path d="M5 6c6.5-2.5 12-2.5 18 0 2.5 4 2.5 9 0 13-5.5 2.5-11.5 2.5-18 0-2.5-4-2.5-9 0-13z" />
              <path d="M7.5 5l4 15M12.5 4l4 16M17.5 5l3 14" strokeWidth="1.3" />
            </g>

            {/* Quill feather */}
            <g transform="translate(402, 132) rotate(-29)" className="text-[#1E3A8A] dark:text-sky-400" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 23c1.5-9 7.5-16 15-20-1 9-6 15.5-13 18z" />
              <path d="M3 25L18 6.5" />
            </g>

            {/* Village hut */}
            <g transform="translate(26, 178) rotate(11)" className="text-[#C2410C] dark:text-amber-400" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
              <path d="M2 12L12.5 2.5l11.5 9M5 11.5l1 11.5h14V11M11 23v-6.5h4V23" />
            </g>

            {/* Water droplet */}
            <g transform="translate(122, 188) rotate(-16)" className="text-[#0F766E] dark:text-cyan-400" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round">
              <path d="M11 2.5c3.5 6 7.5 10 7.5 14a7.5 7.5 0 1 1-15 0c0-4 4-8 7.5-14z" />
              <path d="M1 26c6 2.5 14 2.5 20 0" strokeWidth="1.4" />
            </g>

            {/* Lightbulb */}
            <g transform="translate(216, 168) rotate(17)" className="text-[#D97706] dark:text-amber-300" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round">
              <path d="M11.5 4c4 0 6.5 3.5 6.5 6.5 0 2.5-1.5 4-3 6l-1 3h-5l-1-3c-1.5-2-3-3.5-3-6 0-3 2.5-6.5 6.5-6.5z" />
              <path d="M9 22h5M11.5 1v1.5M3.5 7.5l1.5 1M19.5 7.5l-1.5 1" />
            </g>

            {/* Crooked envelope */}
            <g transform="translate(310, 178) rotate(-13)" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
              <path d="M2 4c7-1 15 1 21-1l-1 15c-7 1-14 0-20 1z" />
              <path d="M3 5l10 7.5L23 4" />
            </g>

            {/* Crescent moon & star */}
            <g transform="translate(382, 212) rotate(22)" className="text-[#1E3A8A] dark:text-sky-300" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round">
              <path d="M13 3c-5 1.5-8 6.5-6.5 11.5 1.5 6 7.5 8 12.5 6-4 1-8-2.5-9-6.5s1-8.5 3-11z" />
              <path d="M21 5l1 2.5 2.5 1-2.5 1-1 2.5-1-2.5-2.5-1 2.5-1z" strokeWidth="1.4" />
            </g>

            {/* Sprout leaf */}
            <g transform="translate(72, 232) rotate(-24)" className="text-[#15803D] dark:text-emerald-400" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round">
              <path d="M11 24V12.5c0-5 4-9 9-9-1 6-3.5 9-9 9" />
              <path d="M11 16.5c-5 0-8-3.5-9-8 5 0 9 3.5 9 8z" />
            </g>

            {/* Peacock eye feather */}
            <g transform="translate(162, 232) rotate(19)" className="text-[#0F766E] dark:text-cyan-400" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round">
              <path d="M10 25c0-7.5 2.5-13 6.5-18" />
              <path d="M15 3c5 1 7.5 6.5 5 11.5s-8 6-11.5 2.5c-3-4-1-10.5 6.5-14z" />
              <path d="M14 9c1.5 0 3 1.5 2.5 4s-3.5 2.5-4 1 0-4 1.5-5z" fill="currentColor" fillOpacity="0.35" />
            </g>

            {/* Stethoscope */}
            <g transform="translate(254, 224) rotate(-17)" className="text-[#C2410C] dark:text-rose-400" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round">
              <path d="M5 3v6.5c0 5 3.5 7.5 6.5 7.5s6.5-2.5 6.5-7.5V3" />
              <path d="M11.5 17v5c0 3.5 4 4 6.5 1.5s1.5-6.5-1-7" />
              <circle cx="19.5" cy="17" r="2" />
            </g>

            {/* Bridge arch (Setu) */}
            <g transform="translate(342, 246) rotate(9)" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round">
              <path d="M2 16h28" />
              <path d="M4 16c2.5-7.5 7.5-10 11.5-10s9 2.5 11.5 10" />
              <path d="M7.5 16v5M15.5 16v5M23.5 16v5" />
            </g>

            {/* Spectacles */}
            <g transform="translate(26, 294) rotate(14)" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round">
              <path d="M2.5 10c0-3 3-5 6-4s4 3 3 6.5-4 4-6.5 3-2.5-3-2.5-5.5zM16.5 11c0-3 3-5 6-4s4 3 3 6.5-4 4-6.5 3-2.5-3-2.5-5.5z" />
              <path d="M11.5 10c1.5-1.5 3.5-1.5 5 0M2.5 8.5l3-5M25.5 9l2.5-5" />
            </g>

            {/* Charkha */}
            <g transform="translate(114, 298) rotate(-14)" className="text-[#1E3A8A] dark:text-sky-400" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
              <path d="M11 4c5 0 9 4 8 9s-5 8-10 7.5-7.5-5-6.5-10 4-6.5 8.5-6.5z" />
              <path d="M11 4v16M2.5 12h17M5 6.5l11.5 11.5M16.5 6.5L5 18M19 13h8l-1 8H8" />
            </g>

            {/* Earthen matka */}
            <g transform="translate(212, 282) rotate(21)" className="text-[#B45309] dark:text-amber-300" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round">
              <path d="M9 5h8l-1.5 3c4 1.5 6.5 6 6 11-1 4-5 6.5-9 6.5s-8-2.5-9-6.5c-1-5 2-9.5 6-11z" />
              <path d="M6 15c4 1.5 10 1.5 14 0" strokeDasharray="2.5 2.5" />
            </g>

            {/* Raincloud */}
            <g transform="translate(298, 304) rotate(-12)" className="text-[#0F766E] dark:text-cyan-400" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round">
              <path d="M6.5 16c-3 0-5-2.5-5-5s2.5-5 5-5c1-3 4-5 7.5-4 3 0 6 2.5 6 5 3 0 5 2.5 5 5s-2.5 4-5 4z" />
              <path d="M7.5 19.5l-1.5 3M13.5 19.5l-1.5 3M19 19.5l-1.5 3" />
            </g>

            {/* Festival horn */}
            <g transform="translate(384, 316) rotate(-25)" className="text-[#C2410C] dark:text-rose-400" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round">
              <path d="M2.5 13c5-1.5 11-5 15.5-10l2.5 17.5c-6-2.5-11.5-4-18-4z" />
              <path d="M23 6.5l3-2.5M24 11.5h4M23 16.5l3 2.5" />
            </g>

            {/* Extra tightly-packed micro doodles (heart, butterfly, lightning, key, clock, flower, temple bell, boat) */}
            <g transform="translate(54, 344) rotate(18)" className="text-[#C2410C] dark:text-rose-400" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round">
              <path d="M11 19c-6-4-9-7.5-8-11.5 1-3 4-5 6.5-3 1.5 1 2.5 2.5 2.5 3 1-1.5 2.5-3 4-3 3 0 6 2.5 5 6-1 4-5 6.5-10 8.5z" />
            </g>

            <g transform="translate(166, 356) rotate(-19)" className="text-[#0F766E] dark:text-cyan-400" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
              <path d="M12 4v14M12 11c-5-6-10-4-9 2s6 6 9 1c3 5 8 5 9-1s-4-8-9-2z" />
            </g>

            <g transform="translate(262, 358) rotate(14)" className="text-[#D97706] dark:text-amber-300" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round">
              <path d="M12 2L4 13h7l-2 9 9-12h-7z" />
            </g>

            <g transform="translate(342, 366) rotate(-22)" className="text-[#15803D] dark:text-emerald-400" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
              <path d="M3 14c6 2 14 2 20 0l-3 5c-4 1-10 1-14 0z" />
              <path d="M13 14V5l6 4-6 3" />
            </g>

            <g transform="translate(410, 404) rotate(13)" className="text-[#1E3A8A] dark:text-sky-400" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
              <path d="M11 4c-4 0-6 4-6 8l-2 4h16l-2-4c0-4-2-8-6-8z" />
              <circle cx="11" cy="18.5" r="1.5" fill="currentColor" />
            </g>

            <g transform="translate(20, 412) rotate(-17)" className="text-[#B45309] dark:text-amber-300" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
              <circle cx="7" cy="11" r="4" />
              <path d="M11 11h11M18 11v4M21 11v3" />
            </g>

            <g transform="translate(216, 414) rotate(19)" className="text-[#C2410C] dark:text-amber-400" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
              <path d="M12 3c2 4 6 4 6 0 2 4 5 1 3 5 4 1 3 5-1 5 3 3 0 6-3 4-1 4-5 4-5 0-3 2-6-1-3-4-4 0-5-4-1-5-2-4 1-1 3-5z" />
            </g>

            {/* Tightly packed squiggles, spirals, sparks, waves & dots everywhere */}
            <g fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" opacity="0.78">
              <path d="M88 42c4-5 11-3 9 2s-8 3-6-2" />
              <path d="M174 22q5-6 11 0t11-1" />
              <path d="M276 58c-3-5 5-9 8-4 2 4-4 8-6 2" />
              <path d="M366 26l3 6 6-2" />
              <path d="M44 106c5 2 5 9-1 10-5 1-6-6-2-8" />
              <path d="M138 114q6 5 11-1t11 1" />
              <path d="M236 104l4-5 3 6 5-4" />
              <path d="M326 116c5-4 10 2 7 6s-9 1-5-4" />
              <path d="M96 168q5-5 10 1t10-1" />
              <path d="M192 162l2 5 5 1-4 4 1 5-4-3-5 2 1-5-4-4 5-1z" />
              <path d="M284 166c-4 4-1 11 4 8s2-9-2-6" />
              <path d="M376 172l6-2-2 6 6 2" />
              <path d="M46 218q7-5 11 2t10-2" />
              <path d="M142 224c4-5 10-1 8 4-2 5-9 2-6-3" />
              <path d="M242 268l3 5 5-1-3 4 3 5-5-1-3 5-2-5-5-1 5-3z" />
              <path d="M342 288c3 5 9 3 9-2" />
              <path d="M416 254q5 5 10 0t10 2" />
              <path d="M88 342c-4-5 3-10 7-6 4 4-2 9-6 5" />
              <path d="M188 332l5-4 3 6 5-3" />
              <path d="M288 346q5-5 10 1t10-1" />
              <path d="M376 348c4 4 10 1 7-4-3-4-9-1-6 4" />
              <path d="M134 416l5-4 3 5 5-3" />
              <path d="M282 422q6-5 11 1t10-2" />
              <path d="M388 424c-4-4 3-9 7-5" />
              <circle cx="88" cy="14" r="1.8" fill="currentColor" />
              <circle cx="192" cy="108" r="1.8" fill="currentColor" />
              <circle cx="316" cy="56" r="1.8" fill="currentColor" />
              <circle cx="408" cy="86" r="1.8" fill="currentColor" />
              <circle cx="16" cy="212" r="1.8" fill="currentColor" />
              <circle cx="192" cy="272" r="1.8" fill="currentColor" />
              <circle cx="364" cy="198" r="1.8" fill="currentColor" />
              <circle cx="94" cy="274" r="1.8" fill="currentColor" />
              <circle cx="292" cy="222" r="1.8" fill="currentColor" />
              <circle cx="38" cy="348" r="1.8" fill="currentColor" />
              <circle cx="234" cy="336" r="1.8" fill="currentColor" />
              <circle cx="426" cy="316" r="1.8" fill="currentColor" />
            </g>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#india-organic-doodle)" />
      </svg>
    </div>
  );
};
