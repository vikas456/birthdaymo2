import React from 'react';
import './FlowerDecor.css';

const petalAngles = [0, 60, 120, 180, 240, 300];

function Flower({ x, y, r = 10, color = '#dab8e8', center = '#fff', opacity = 1 }) {
  return (
    <g transform={`translate(${x},${y})`} opacity={opacity}>
      {petalAngles.map((angle, i) => {
        const rad = (angle * Math.PI) / 180;
        const px = Math.cos(rad) * r * 0.7;
        const py = Math.sin(rad) * r * 0.7;
        return <ellipse key={i} cx={px} cy={py} rx={r * 0.45} ry={r * 0.28} fill={color} transform={`rotate(${angle} ${px} ${py})`} />;
      })}
      <circle cx={0} cy={0} r={r * 0.3} fill={center} />
    </g>
  );
}

export default function FlowerDecor({ position }) {
  const posClass = `fd-${position}`;

  return (
    <svg
      className={`flower-decor ${posClass}`}
      width="120"
      height="120"
      viewBox="0 0 120 120"
      fill="none"
    >
      {position === 'top-left' && (
        <>
          <Flower x={20} y={20} r={18} color="#dab8e8" center="#f9f0ff" />
          <Flower x={48} y={10} r={11} color="#c8a0d8" center="#fff" opacity={0.7} />
          <Flower x={10} y={50} r={10} color="#e8cff5" center="#fff" opacity={0.6} />
          {/* basketball detail */}
          <circle cx={70} cy={20} r={8} fill="none" stroke="#c8a0d8" strokeWidth="1.2" opacity="0.4" />
          <path d="M64 16 Q70 20 76 16" stroke="#c8a0d8" strokeWidth="0.8" fill="none" opacity="0.4" />
          <path d="M64 24 Q70 20 76 24" stroke="#c8a0d8" strokeWidth="0.8" fill="none" opacity="0.4" />
          <line x1="62" y1="20" x2="78" y2="20" stroke="#c8a0d8" strokeWidth="0.8" opacity="0.4" />
          {/* leaves */}
          <ellipse cx={35} cy={36} rx={8} ry={3} fill="#a8d5a2" opacity={0.7} transform="rotate(-40 35 36)" />
          <ellipse cx={24} cy={38} rx={8} ry={3} fill="#a8d5a2" opacity={0.6} transform="rotate(20 24 38)" />
        </>
      )}
      {position === 'top-right' && (
        <>
          <Flower x={100} y={20} r={18} color="#c8a0d8" center="#f9f0ff" />
          <Flower x={72} y={10} r={11} color="#dab8e8" center="#fff" opacity={0.7} />
          <Flower x={110} y={50} r={10} color="#e8cff5" center="#fff" opacity={0.6} />
          <ellipse cx={80} cy={38} rx={8} ry={3} fill="#a8d5a2" opacity={0.7} transform="rotate(40 80 38)" />
          <ellipse cx={90} cy={42} rx={8} ry={3} fill="#a8d5a2" opacity={0.6} transform="rotate(-20 90 42)" />
        </>
      )}
      {position === 'bottom-left' && (
        <>
          <Flower x={20} y={100} r={16} color="#e8cff5" center="#fff" />
          <Flower x={46} y={110} r={10} color="#dab8e8" center="#f9f0ff" opacity={0.7} />
          <Flower x={8} y={75} r={9} color="#c8a0d8" center="#fff" opacity={0.6} />
          <ellipse cx={32} cy={82} rx={7} ry={2.5} fill="#a8d5a2" opacity={0.7} transform="rotate(30 32 82)" />
        </>
      )}
      {position === 'bottom-right' && (
        <>
          <Flower x={100} y={100} r={16} color="#dab8e8" center="#f9f0ff" />
          <Flower x={74} y={110} r={10} color="#e8cff5" center="#fff" opacity={0.7} />
          <Flower x={112} y={75} r={9} color="#c8a0d8" center="#fff" opacity={0.6} />
          {/* basketball detail */}
          <circle cx={60} cy={105} r={8} fill="none" stroke="#c8a0d8" strokeWidth="1.2" opacity="0.4" />
          <path d="M54 101 Q60 105 66 101" stroke="#c8a0d8" strokeWidth="0.8" fill="none" opacity="0.4" />
          <path d="M54 109 Q60 105 66 109" stroke="#c8a0d8" strokeWidth="0.8" fill="none" opacity="0.4" />
          <line x1="52" y1="105" x2="68" y2="105" stroke="#c8a0d8" strokeWidth="0.8" opacity="0.4" />
          <ellipse cx={90} cy={88} rx={7} ry={2.5} fill="#a8d5a2" opacity={0.7} transform="rotate(-30 90 88)" />
        </>
      )}
    </svg>
  );
}
