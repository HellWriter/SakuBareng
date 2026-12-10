import React, { useEffect, useState } from 'react';
import bcaLogo from '../../assets/logos/bca.svg';
import mandiriLogo from '../../assets/logos/mandiri.svg';
import briLogo from '../../assets/logos/bri.svg';
import bniLogo from '../../assets/logos/bni.svg';
import bsiLogo from '../../assets/logos/bsi.svg';
import cimbLogo from '../../assets/logos/cimb.svg';
import seabankLogo from '../../assets/logos/seabank.svg';
import visaLogo from '../../assets/logos/visa.svg';
import gopayLogo from '../../assets/logos/gopay.svg';
import ovoLogo from '../../assets/logos/ovo.svg';
import danaLogo from '../../assets/logos/dana.svg';
import shopeepayLogo from '../../assets/logos/shopeepay.svg';
import shopeeLogo from '../../assets/logos/shopee.svg';
import travelokaLogo from '../../assets/logos/traveloka.svg';
import tokopediaLogo from '../../assets/logos/tokopedia.svg';
import alfamartLogo from '../../assets/logos/alfamart.svg';
import indomaretLogo from '../../assets/logos/indomaret.svg';
import qrisLogo from '../../assets/logos/qris.svg';
import gameLogo from '../../assets/logos/game.svg';
import kampusLogo from '../../assets/logos/kampus.svg';
import gramediaLogo from '../../assets/logos/gramedia.svg';
import kopikenanganLogo from '../../assets/logos/kopikenangan.svg';

export type BrandLogoSize = 'sm' | 'md' | 'lg';

const BRAND_LOGO_MAP: Record<string, string> = {
  bca: bcaLogo,
  mandiri: mandiriLogo,
  bri: briLogo,
  bni: bniLogo,
  bsi: bsiLogo,
  cimb: cimbLogo,
  seabank: seabankLogo,
  visa: visaLogo,
  gopay: gopayLogo,
  ovo: ovoLogo,
  dana: danaLogo,
  shopeepay: shopeepayLogo,
  shopee: shopeeLogo,
  traveloka: travelokaLogo,
  tokopedia: tokopediaLogo,
  alfamart: alfamartLogo,
  indomaret: indomaretLogo,
  qris: qrisLogo,
  game: gameLogo,
  kampus: kampusLogo,
  gramedia: gramediaLogo,
  kopikenangan: kopikenanganLogo,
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
  if (n.includes('kopi kenangan')) return 'kopikenangan';
  if (n.includes('gramedia')) return 'gramedia';
  if (n.includes('kampus') || n.includes('sekolah') || n.includes('utbk')) return 'kampus';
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
  { width: string; height: string; radius: string; padding: string; border: string; fontSize: string }
> = {
  sm: { width: '34px', height: '22px', radius: '6px', padding: '2px 4px', border: '1.5px solid #000000', fontSize: '11px' },
  md: { width: '50px', height: '40px', radius: '12px', padding: '4px 6px', border: '2px solid #000000', fontSize: '13px' },
  lg: { width: '64px', height: '48px', radius: '14px', padding: '5px 7px', border: '2px solid #000000', fontSize: '15px' },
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
  const src = key ? BRAND_LOGO_MAP[key] : null;
  const cfg = SIZE_CONFIG[size];

  return (
    <span
      title={name}
      style={{
        width: cfg.width,
        height: cfg.height,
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
            maxWidth: '100%',
            maxHeight: '100%',
            objectFit: 'contain',
            display: 'block',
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
