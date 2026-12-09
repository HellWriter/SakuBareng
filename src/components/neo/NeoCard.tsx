import React from 'react';

export type NeoCardVariant =
  | 'surface'
  | 'lime'
  | 'yellow'
  | 'violet'
  | 'mint'
  | 'magenta'
  | 'grey'
  | 'black';

const BG_MAP: Record<NeoCardVariant, string> = {
  surface: 'var(--neo-surface)',
  lime: 'var(--neo-lime)',
  yellow: 'var(--neo-yellow)',
  violet: 'var(--neo-violet)',
  mint: 'var(--neo-mint)',
  magenta: 'var(--neo-magenta)',
  grey: 'var(--neo-grey)',
  black: 'var(--neo-ink)',
};

interface NeoCardProps {
  children: React.ReactNode;
  variant?: NeoCardVariant;
  hero?: boolean;
  pressable?: boolean;
  padding?: string | number;
  onClick?: () => void;
  style?: React.CSSProperties;
  className?: string;
}

export const NeoCard: React.FC<NeoCardProps> = ({
  children,
  variant = 'surface',
  hero = false,
  pressable = false,
  padding = '14px',
  onClick,
  style,
  className = '',
}) => {
  const isInteractive = Boolean(onClick) || pressable;

  const {
    display,
    flexDirection,
    gap,
    rowGap,
    columnGap,
    alignItems,
    justifyContent,
    alignContent,
    placeItems,
    placeContent,
    flexWrap,
    gridTemplateColumns,
    gridTemplateRows,
    textAlign,
    ...outerExtra
  } = style || {};

  const outerStyle: React.CSSProperties = {
    background: BG_MAP[variant],
    color: variant === 'black' ? '#FFFFFF' : 'var(--neo-ink)',
    border: hero ? 'var(--border-hero)' : 'var(--border-card)',
    boxShadow: 'var(--shadow-card)',
    borderRadius: 'var(--r-card)',
    padding,
    width: '100%',
    flexShrink: 0,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'stretch',
    textAlign: textAlign || 'left',
    ...outerExtra,
  };

  const innerStyle: React.CSSProperties = {
    width: '100%',
    minWidth: 0,
    ...(outerExtra.height ? { flex: 1, height: '100%' } : {}),
    ...(display !== undefined ? { display } : {}),
    ...(flexDirection !== undefined ? { flexDirection } : {}),
    ...(gap !== undefined ? { gap } : {}),
    ...(rowGap !== undefined ? { rowGap } : {}),
    ...(columnGap !== undefined ? { columnGap } : {}),
    ...(alignItems !== undefined ? { alignItems } : {}),
    ...(justifyContent !== undefined ? { justifyContent } : {}),
    ...(alignContent !== undefined ? { alignContent } : {}),
    ...(placeItems !== undefined ? { placeItems } : {}),
    ...(placeContent !== undefined ? { placeContent } : {}),
    ...(flexWrap !== undefined ? { flexWrap } : {}),
    ...(gridTemplateColumns !== undefined ? { gridTemplateColumns } : {}),
    ...(gridTemplateRows !== undefined ? { gridTemplateRows } : {}),
    ...(textAlign !== undefined ? { textAlign } : {}),
  };

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        className={`neo-pressable ${hero ? 'neo-hero-card' : ''} ${className}`}
        style={outerStyle}
      >
        {hero && <div className="neo-hero-blob-magenta" />}
        <div className={hero ? 'neo-hero-content' : undefined} style={innerStyle}>
          {children}
        </div>
      </button>
    );
  }

  return (
    <div
      className={`${isInteractive ? 'neo-pressable' : ''} ${hero ? 'neo-hero-card' : ''} ${className}`}
      style={outerStyle}
    >
      {hero && <div className="neo-hero-blob-magenta" />}
      <div className={hero ? 'neo-hero-content' : undefined} style={innerStyle}>
        {children}
      </div>
    </div>
  );
};
