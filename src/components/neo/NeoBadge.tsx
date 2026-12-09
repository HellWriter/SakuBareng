import React from 'react';

export type NeoColorToken =
  | 'lime'
  | 'mint'
  | 'yellow'
  | 'violet'
  | 'magenta'
  | 'orange'
  | 'black'
  | 'white'
  | 'grey';

const COLOR_HEX: Record<NeoColorToken, string> = {
  lime: 'var(--neo-lime)',
  mint: 'var(--neo-mint)',
  yellow: 'var(--neo-yellow)',
  violet: 'var(--neo-violet)',
  magenta: 'var(--neo-magenta)',
  orange: 'var(--neo-orange)',
  black: 'var(--neo-ink)',
  white: 'var(--neo-surface)',
  grey: 'var(--neo-grey)',
};

interface NeoBadgeProps {
  children: React.ReactNode;
  color?: NeoColorToken;
  style?: React.CSSProperties;
}

export const NeoBadge: React.FC<NeoBadgeProps> = ({ children, color = 'lime', style }) => {
  const isBlack = color === 'black';
  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '4px',
        padding: '4px 10px',
        borderRadius: 'var(--r-pill)',
        border: '2px solid #000000',
        background: COLOR_HEX[color],
        color: isBlack ? '#FFFFFF' : '#000000',
        fontSize: '11px',
        fontWeight: 800,
        lineHeight: 1.1,
        whiteSpace: 'nowrap',
        flexShrink: 0,
        ...style,
      }}
    >
      {children}
    </span>
  );
};

interface NeoSplitBadgeProps {
  left: string;
  right: string;
  color?: Exclude<NeoColorToken, 'black'>;
}

export const NeoSplitBadge: React.FC<NeoSplitBadgeProps> = ({
  left,
  right,
  color = 'lime',
}) => (
  <span className="neo-split-badge">
    <span className="neo-split-badge__left" style={{ background: COLOR_HEX[color] }}>
      {left}
    </span>
    <span className="neo-split-badge__right">{right}</span>
  </span>
);

interface NeoProgressBarProps {
  value: number;
  label: string;
  fillColor?: string;
  height?: number;
}

export const NeoProgressBar: React.FC<NeoProgressBarProps> = ({
  value,
  label,
  fillColor = 'var(--neo-ink)',
  height = 12,
}) => {
  const clamped = Math.max(0, Math.min(100, Math.round(value)));
  return (
    <div
      className="neo-bar-track"
      role="progressbar"
      aria-label={label}
      aria-valuenow={clamped}
      aria-valuemin={0}
      aria-valuemax={100}
      style={{ height: `${height}px` }}
    >
      <div
        className="neo-bar-fill"
        style={{
          width: `${clamped}%`,
          background: fillColor,
          borderRightWidth: clamped > 0 && clamped < 100 ? '2px' : '0px',
        }}
      />
    </div>
  );
};
