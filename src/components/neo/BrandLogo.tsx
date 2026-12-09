import React, { useEffect, useState } from 'react';

export type BrandLogoSize = 'sm' | 'md' | 'lg';

function svgToDataUri(svg: string): string {
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg.trim())}`;
}

const BRAND_SVG_MAP: Record<string, string> = {
  bca: svgToDataUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
      <rect width="64" height="64" rx="10" fill="#0060AF"/>
      <path d="M12 18c6-5 15-5 20 0-5 5-14 5-20 0z" fill="#FFFFFF" opacity="0.25"/>
      <text x="32" y="40" text-anchor="middle" fill="#FFFFFF" font-family="Arial,Helvetica,sans-serif" font-weight="900" font-size="22" letter-spacing="-0.5">BCA</text>
    </svg>
  `),
  mandiri: svgToDataUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
      <rect width="64" height="64" rx="10" fill="#003D79"/>
      <path d="M8 22 C22 10, 42 30, 56 16 L56 24 C42 38, 22 18, 8 30 Z" fill="#FFB700"/>
      <text x="32" y="48" text-anchor="middle" fill="#FFFFFF" font-family="Arial,Helvetica,sans-serif" font-weight="800" font-size="13">mandiri</text>
    </svg>
  `),
  bri: svgToDataUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
      <rect width="64" height="64" rx="10" fill="#00529C"/>
      <rect x="8" y="8" width="48" height="48" rx="6" fill="none" stroke="#F37021" stroke-width="3.5"/>
      <text x="32" y="40" text-anchor="middle" fill="#FFFFFF" font-family="Arial,Helvetica,sans-serif" font-weight="900" font-size="22">BRI</text>
    </svg>
  `),
  bni: svgToDataUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
      <rect width="64" height="64" rx="10" fill="#006677"/>
      <path d="M0 44 L64 36 L64 64 L0 64 Z" fill="#F15A22"/>
      <text x="32" y="34" text-anchor="middle" fill="#FFFFFF" font-family="Arial,Helvetica,sans-serif" font-weight="900" font-size="22">BNI</text>
      <text x="32" y="55" text-anchor="middle" fill="#FFFFFF" font-family="Arial,Helvetica,sans-serif" font-weight="900" font-size="12">46</text>
    </svg>
  `),
  bsi: svgToDataUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
      <rect width="64" height="64" rx="10" fill="#00A39D"/>
      <polygon points="48,10 51,18 59,18 53,23 55,31 48,26 41,31 43,23 37,18 45,18" fill="#F9AD19"/>
      <text x="27" y="46" text-anchor="middle" fill="#FFFFFF" font-family="Arial,Helvetica,sans-serif" font-weight="900" font-size="21">BSI</text>
    </svg>
  `),
  cimb: svgToDataUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
      <rect width="64" height="64" rx="10" fill="#790008"/>
      <polygon points="10,16 32,16 24,30 10,30" fill="#ED1C24"/>
      <polygon points="34,16 54,16 54,30 26,30" fill="#FFFFFF" opacity="0.2"/>
      <text x="32" y="48" text-anchor="middle" fill="#FFFFFF" font-family="Arial,Helvetica,sans-serif" font-weight="900" font-size="16">CIMB</text>
    </svg>
  `),
  seabank: svgToDataUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
      <rect width="64" height="64" rx="10" fill="#FF6600"/>
      <path d="M12 24 Q22 14 32 24 T52 24" fill="none" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round"/>
      <text x="32" y="48" text-anchor="middle" fill="#FFFFFF" font-family="Arial,Helvetica,sans-serif" font-weight="900" font-size="13">SeaBank</text>
    </svg>
  `),
  visa: svgToDataUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
      <rect width="64" height="64" rx="10" fill="#1A1F71"/>
      <rect x="0" y="50" width="64" height="14" fill="#F7B600"/>
      <text x="32" y="38" text-anchor="middle" fill="#FFFFFF" font-family="Arial,Helvetica,sans-serif" font-style="italic" font-weight="900" font-size="20">VISA</text>
    </svg>
  `),
  gopay: svgToDataUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
      <rect width="64" height="64" rx="10" fill="#00AED6"/>
      <circle cx="32" cy="24" r="11" fill="#FFFFFF"/>
      <circle cx="32" cy="24" r="5" fill="#00AED6"/>
      <text x="32" y="52" text-anchor="middle" fill="#FFFFFF" font-family="Arial,Helvetica,sans-serif" font-weight="900" font-size="14">gopay</text>
    </svg>
  `),
  ovo: svgToDataUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
      <rect width="64" height="64" rx="10" fill="#4C3494"/>
      <text x="32" y="41" text-anchor="middle" fill="#FFFFFF" font-family="Arial,Helvetica,sans-serif" font-weight="900" font-size="23">OVO</text>
    </svg>
  `),
  dana: svgToDataUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
      <rect width="64" height="64" rx="10" fill="#118EEA"/>
      <path d="M14 22 C24 14, 40 30, 50 20 L50 28 C40 38, 24 22, 14 30 Z" fill="#FFFFFF"/>
      <text x="32" y="50" text-anchor="middle" fill="#FFFFFF" font-family="Arial,Helvetica,sans-serif" font-weight="900" font-size="16">DANA</text>
    </svg>
  `),
  shopeepay: svgToDataUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
      <rect width="64" height="64" rx="10" fill="#EE4D2D"/>
      <rect x="14" y="14" width="36" height="24" rx="6" fill="#FFFFFF"/>
      <text x="32" y="31" text-anchor="middle" fill="#EE4D2D" font-family="Arial,Helvetica,sans-serif" font-weight="900" font-size="14">SPay</text>
      <text x="32" y="53" text-anchor="middle" fill="#FFFFFF" font-family="Arial,Helvetica,sans-serif" font-weight="800" font-size="11">Shopee</text>
    </svg>
  `),
  shopee: svgToDataUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
      <rect width="64" height="64" rx="10" fill="#EE4D2D"/>
      <path d="M22 22 C22 14, 42 14, 42 22" fill="none" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round"/>
      <rect x="15" y="21" width="34" height="31" rx="5" fill="#FFFFFF"/>
      <text x="32" y="44" text-anchor="middle" fill="#EE4D2D" font-family="Arial,Helvetica,sans-serif" font-weight="900" font-size="22">S</text>
    </svg>
  `),
  traveloka: svgToDataUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
      <rect width="64" height="64" rx="10" fill="#0194F3"/>
      <path d="M16 32 L32 16 L48 26 L36 32 L46 42 L30 37 L20 46 Z" fill="#FFFFFF"/>
      <circle cx="46" cy="18" r="4" fill="#90E0EF"/>
    </svg>
  `),
  tokopedia: svgToDataUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
      <rect width="64" height="64" rx="10" fill="#03AC0E"/>
      <path d="M22 20 C22 13, 42 13, 42 20" fill="none" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round"/>
      <rect x="14" y="20" width="36" height="30" rx="8" fill="#FFFFFF"/>
      <circle cx="25" cy="34" r="5" fill="#03AC0E"/>
      <circle cx="39" cy="34" r="5" fill="#03AC0E"/>
      <polygon points="32,37 28,43 36,43" fill="#FFB700"/>
    </svg>
  `),
  alfamart: svgToDataUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
      <rect width="64" height="64" rx="10" fill="#005BAA"/>
      <rect x="0" y="0" width="64" height="26" fill="#ED1C24"/>
      <rect x="0" y="24" width="64" height="6" fill="#FFF200"/>
      <text x="32" y="50" text-anchor="middle" fill="#FFFFFF" font-family="Arial,Helvetica,sans-serif" font-weight="900" font-size="17">ALFA</text>
    </svg>
  `),
  indomaret: svgToDataUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
      <rect width="64" height="64" rx="10" fill="#FFFFFF"/>
      <rect x="0" y="0" width="64" height="20" fill="#0055A5"/>
      <rect x="0" y="20" width="64" height="24" fill="#ED1C24"/>
      <rect x="0" y="44" width="64" height="20" fill="#FFD100"/>
      <text x="32" y="38" text-anchor="middle" fill="#FFFFFF" font-family="Arial,Helvetica,sans-serif" font-weight="900" font-size="16">IDM</text>
    </svg>
  `),
  qris: svgToDataUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
      <rect width="64" height="64" rx="10" fill="#111111"/>
      <rect x="8" y="8" width="14" height="14" rx="2" fill="none" stroke="#E11D48" stroke-width="3.5"/>
      <rect x="42" y="8" width="14" height="14" rx="2" fill="none" stroke="#FFFFFF" stroke-width="3.5"/>
      <text x="32" y="48" text-anchor="middle" fill="#FFFFFF" font-family="Arial,Helvetica,sans-serif" font-weight="900" font-size="19">QRIS</text>
    </svg>
  `),
  game: svgToDataUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
      <rect width="64" height="64" rx="10" fill="#6D28D9"/>
      <rect x="12" y="20" width="40" height="24" rx="10" fill="#FFFFFF"/>
      <path d="M21 28 V36 M17 32 H25" stroke="#6D28D9" stroke-width="3.5" stroke-linecap="round"/>
      <circle cx="40" cy="29" r="3" fill="#EC4899"/>
      <circle cx="45" cy="34" r="3" fill="#10B981"/>
    </svg>
  `),
  kampus: svgToDataUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
      <rect width="64" height="64" rx="10" fill="#1D4ED8"/>
      <polygon points="32,12 54,24 32,36 10,24" fill="#FFFFFF"/>
      <path d="M18 30 V43 C18 47, 46 47, 46 43 V30" fill="none" stroke="#FACC15" stroke-width="4"/>
    </svg>
  `),
  gramedia: svgToDataUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
      <rect width="64" height="64" rx="10" fill="#0066B3"/>
      <text x="32" y="42" text-anchor="middle" fill="#FFFFFF" font-family="Arial,Helvetica,sans-serif" font-weight="900" font-size="26">G</text>
      <rect x="16" y="48" width="32" height="5" rx="2.5" fill="#F7941D"/>
    </svg>
  `),
  kopikenangan: svgToDataUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
      <rect width="64" height="64" rx="10" fill="#1F2937"/>
      <path d="M32 48 C18 38, 16 24, 24 19 C28 16, 32 21, 32 24 C32 21, 36 16, 40 19 C48 24, 46 38, 32 48 Z" fill="#EF4444"/>
      <text x="32" y="36" text-anchor="middle" fill="#FFFFFF" font-family="Arial,Helvetica,sans-serif" font-weight="900" font-size="13">KK</text>
    </svg>
  `),
};

export function resolveBrandKey(name: string): string | null {
  const n = name.toLowerCase();
  if (n.includes('shopeepay')) return 'shopeepay';
  if (n.includes('shopee')) return 'shopee';
  if (n.includes('traveloka')) return 'traveloka';
  if (n.includes('tokopedia')) return 'tokopedia';
  if (n.includes('gopay')) return 'gopay';
  if (n.includes('ovo')) return 'ovo';
  if (n.includes('dana') && !n.includes('tambahan dana') && !n.includes('sumber dana')) return 'dana';
  if (n.includes('alfamart') || n.includes('alfamidi')) return 'alfamart';
  if (n.includes('indomaret')) return 'indomaret';
  if (n.includes('bca')) return 'bca';
  if (n.includes('mandiri')) return 'mandiri';
  if (n.includes('bri')) return 'bri';
  if (n.includes('bni')) return 'bni';
  if (n.includes('bsi')) return 'bsi';
  if (n.includes('cimb')) return 'cimb';
  if (n.includes('seabank')) return 'seabank';
  if (n.includes('visa')) return 'visa';
  if (n.includes('qris')) return 'qris';
  if (n.includes('game')) return 'game';
  if (n.includes('kampus') || n.includes('sekolah') || n.includes('utbk')) return 'kampus';
  if (n.includes('gramedia')) return 'gramedia';
  if (n.includes('kopi kenangan')) return 'kopikenangan';
  return null;
}

function getInitials(name: string): string {
  const words = name
    .replace(/[^a-zA-Z0-9\s]/g, ' ')
    .trim()
    .split(/\s+/)
    .filter((w) => w.length > 0 && !['bank', 'kartu', 'debit', 'kredit', 'pt', 'tbk'].includes(w.toLowerCase()));
  if (words.length === 0) return name.slice(0, 2).toUpperCase() || 'SB';
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return (words[0][0] + words[1][0]).toUpperCase();
}

const SIZE_CONFIG: Record<
  BrandLogoSize,
  { box: string; radius: string; padding: string; border: string; fontSize: string }
> = {
  sm: { box: '22px', radius: '6px', padding: '2px', border: '1.5px solid #000000', fontSize: '11px' },
  md: { box: '40px', radius: '12px', padding: '4px', border: '2px solid #000000', fontSize: '13px' },
  lg: { box: '48px', radius: '14px', padding: '5px', border: '2px solid #000000', fontSize: '15px' },
};

interface BrandLogoProps {
  name: string;
  size?: BrandLogoSize;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ name, size = 'md' }) => {
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [name]);

  const key = resolveBrandKey(name);
  const src = key ? BRAND_SVG_MAP[key] : null;
  const cfg = SIZE_CONFIG[size];

  return (
    <span
      title={name}
      style={{
        width: cfg.box,
        height: cfg.box,
        borderRadius: cfg.radius,
        border: cfg.border,
        background: '#FFFFFF',
        padding: cfg.padding,
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        flexShrink: 0,
      }}
    >
      {src && !imgFailed ? (
        <img
          src={src}
          alt={`Logo ${name}`}
          onError={() => setImgFailed(true)}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'contain',
            display: 'block',
            borderRadius: '4px',
          }}
        />
      ) : (
        <span
          aria-hidden="true"
          style={{
            fontSize: cfg.fontSize,
            fontWeight: 900,
            color: '#000000',
            lineHeight: 1,
            letterSpacing: '-0.03em',
          }}
        >
          {getInitials(name)}
        </span>
      )}
    </span>
  );
};
