import React from 'react';
import { Check } from 'lucide-react';
import sakuBarengLogoImg from '../../assets/sakubareng-logo.png';

export const NeoStarburst: React.FC<{ size?: number }> = ({ size = 104 }) => (
  <div style={{ position: 'relative', width: size, height: size, margin: '0 auto' }}>
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none">
      {/* Lime 8-arm starburst with thick black stroke */}
      <path
        d="M50 4 L58 28 L82 18 L72 42 L96 50 L72 58 L82 82 L58 72 L50 96 L42 72 L18 82 L28 58 L4 50 L28 42 L18 18 L42 28 Z"
        fill="#BEFF6C"
        stroke="#000000"
        strokeWidth="3.2"
        strokeLinejoin="round"
      />
    </svg>
    <div
      style={{
        position: 'absolute',
        inset: 0,
        display: 'grid',
        placeItems: 'center',
      }}
    >
      <Check size={Math.round(size * 0.34)} strokeWidth={3.5} color="#000000" />
    </div>
  </div>
);

export const SakuBarengLogo: React.FC<{ size?: number }> = ({ size = 144 }) => (
  <img
    src={sakuBarengLogoImg}
    alt="Logo SakuBareng"
    style={{
      width: size,
      height: size,
      objectFit: 'contain',
      display: 'block',
      margin: '0 auto',
    }}
  />
);
