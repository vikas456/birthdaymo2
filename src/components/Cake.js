import React from 'react';
import './Cake.css';

export default function Cake({ small = false }) {
  const scale = small ? 0.75 : 1;
  const w = 200 * scale;
  const h = 210 * scale;

  return (
    <svg
      className="cake-svg"
      width={w}
      height={h}
      viewBox="0 0 200 210"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* ── Tier 3 (bottom) ── */}
      <rect x="20" y="145" width="160" height="52" rx="8" fill="#c8a0d8" />
      <rect x="20" y="145" width="160" height="14" rx="4" fill="#dab8e8" />
      {/* frosting drips */}
      {[35,60,85,110,135,160].map((x, i) => (
        <ellipse key={i} cx={x} cy={150} rx={7} ry={9} fill="#f0dff8" opacity="0.85" />
      ))}
      {/* bottom flowers */}
      <circle cx="55" cy="168" r="5" fill="#f2b8d0" />
      <circle cx="55" cy="168" r="2.5" fill="#fff" />
      <circle cx="100" cy="172" r="5" fill="#f2b8d0" />
      <circle cx="100" cy="172" r="2.5" fill="#fff" />
      <circle cx="145" cy="168" r="5" fill="#f2b8d0" />
      <circle cx="145" cy="168" r="2.5" fill="#fff" />
      {/* green leaves */}
      <ellipse cx="48" cy="165" rx="4" ry="2" fill="#a8d5a2" transform="rotate(-30 48 165)" />
      <ellipse cx="62" cy="165" rx="4" ry="2" fill="#a8d5a2" transform="rotate(30 62 165)" />
      <ellipse cx="93" cy="169" rx="4" ry="2" fill="#a8d5a2" transform="rotate(-30 93 169)" />
      <ellipse cx="107" cy="169" rx="4" ry="2" fill="#a8d5a2" transform="rotate(30 107 169)" />
      <ellipse cx="138" cy="165" rx="4" ry="2" fill="#a8d5a2" transform="rotate(-30 138 165)" />
      <ellipse cx="152" cy="165" rx="4" ry="2" fill="#a8d5a2" transform="rotate(30 152 165)" />

      {/* ── Tier 2 (middle) ── */}
      <rect x="38" y="100" width="124" height="48" rx="7" fill="#b88ecc" />
      <rect x="38" y="100" width="124" height="13" rx="4" fill="#d0a8e0" />
      {[52,80,108,136].map((x, i) => (
        <ellipse key={i} cx={x} cy={104} rx={6} ry={8} fill="#f0dff8" opacity="0.85" />
      ))}
      {/* basketball seam detail on tier 2 */}
      <path d="M50 120 Q70 115 90 120 Q110 125 130 120" stroke="#9b6dbd" strokeWidth="1.2" strokeDasharray="3,2" fill="none" opacity="0.5" />
      <circle cx="65" cy="126" r="4.5" fill="#f2b8d0" />
      <circle cx="65" cy="126" r="2" fill="#fff" />
      <circle cx="100" cy="124" r="4.5" fill="#f2b8d0" />
      <circle cx="100" cy="124" r="2" fill="#fff" />
      <circle cx="135" cy="126" r="4.5" fill="#f2b8d0" />
      <circle cx="135" cy="126" r="2" fill="#fff" />

      {/* ── Tier 1 (top) ── */}
      <rect x="60" y="62" width="80" height="42" rx="6" fill="#a87cc0" />
      <rect x="60" y="62" width="80" height="12" rx="4" fill="#c49ad8" />
      {[72,91,110,129].map((x, i) => (
        <ellipse key={i} cx={x} cy={65} rx={5} ry={7} fill="#f0dff8" opacity="0.85" />
      ))}
      <circle cx="85" cy="80" r="4" fill="#f2b8d0" />
      <circle cx="85" cy="80" r="2" fill="#fff" />
      <circle cx="115" cy="80" r="4" fill="#f2b8d0" />
      <circle cx="115" cy="80" r="2" fill="#fff" />

      {/* ── Candle ── */}
      <rect x="88" y="28" width="24" height="36" rx="4" fill="#f0dff8" stroke="#c8a0d8" strokeWidth="1.5" />
      {/* candle stripes */}
      <rect x="88" y="34" width="24" height="4" fill="#dab8e8" opacity="0.6" />
      <rect x="88" y="43" width="24" height="4" fill="#dab8e8" opacity="0.6" />
      <rect x="88" y="52" width="24" height="4" fill="#dab8e8" opacity="0.6" />
      {/* "28" text on candle */}
      <text x="100" y="46" textAnchor="middle" fontSize="11" fontFamily="Playfair Display, serif" fontWeight="700" fill="#6b3d8f">28</text>

      {/* ── Flame ── */}
      <g className="flame-group">
        <ellipse cx="100" cy="22" rx="5" ry="9" fill="#f7c948" className="flame-outer" />
        <ellipse cx="100" cy="23" rx="3" ry="6" fill="#ff9f2e" className="flame-mid" />
        <ellipse cx="100" cy="25" rx="1.5" ry="3" fill="#fff5c2" className="flame-inner" />
      </g>

      {/* wick */}
      <line x1="100" y1="28" x2="100" y2="32" stroke="#7a3daa" strokeWidth="1.5" strokeLinecap="round" />

      {/* glow under flame */}
      <ellipse cx="100" cy="30" rx="12" ry="4" fill="#f7c948" opacity="0.18" className="flame-glow" />
    </svg>
  );
}
