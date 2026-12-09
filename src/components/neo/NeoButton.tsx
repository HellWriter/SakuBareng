import React from 'react';

export type NeoButtonVariant = 'primary' | 'secondary' | 'lime' | 'mint' | 'yellow' | 'danger' | 'ghost';

interface NeoButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: NeoButtonVariant;
  size?: 'md' | 'sm';
  fullWidth?: boolean;
  icon?: React.ReactNode;
}

const STYLE_MAP: Record<NeoButtonVariant, React.CSSProperties> = {
  primary: {
    background: 'var(--neo-ink)',
    color: '#FFFFFF',
    border: 'var(--border-ctl)',
  },
  secondary: {
    background: 'var(--neo-surface)',
    color: 'var(--neo-ink)',
    border: 'var(--border-ctl)',
  },
  lime: {
    background: 'var(--neo-lime)',
    color: 'var(--neo-ink)',
    border: 'var(--border-ctl)',
  },
  mint: {
    background: 'var(--neo-mint)',
    color: 'var(--neo-ink)',
    border: 'var(--border-ctl)',
  },
  yellow: {
    background: 'var(--neo-yellow)',
    color: 'var(--neo-ink)',
    border: 'var(--border-ctl)',
  },
  danger: {
    background: 'var(--neo-orange)',
    color: '#000000',
    border: 'var(--border-ctl)',
  },
  ghost: {
    background: 'transparent',
    color: 'var(--neo-ink)',
    border: '2px solid transparent',
  },
};

export const NeoButton: React.FC<NeoButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  fullWidth = true,
  icon,
  style,
  className = '',
  type = 'button',
  ...rest
}) => {
  // Minimum 44px touch target even for size="sm"
  const height = size === 'sm' ? '44px' : '48px';
  const fontSize = size === 'sm' ? '13.5px' : '15px';

  return (
    <button
      type={type}
      className={`neo-pressable ${className}`}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '8px',
        minHeight: height,
        height,
        padding: size === 'sm' ? '0 14px' : '0 18px',
        width: fullWidth ? '100%' : 'auto',
        maxWidth: '100%',
        borderRadius: 'var(--r-pill)',
        fontWeight: 800,
        fontSize,
        letterSpacing: '-0.01em',
        textAlign: 'center',
        overflow: 'hidden',
        ...STYLE_MAP[variant],
        ...style,
      }}
      {...rest}
    >
      {icon && <span style={{ display: 'inline-flex', flexShrink: 0 }}>{icon}</span>}
      <span className="truncate" style={{ minWidth: 0 }}>
        {children}
      </span>
    </button>
  );
};
