import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { ScreenId } from '../../types/sakubareng';
import { useApp } from '../../state/AppContext';

interface NeoHeaderProps {
  title: string;
  subtitle?: string;
  backTo?: ScreenId;
  onBack?: () => void;
  rightSlot?: React.ReactNode;
  bg?: string;
}

export const NeoHeader: React.FC<NeoHeaderProps> = ({
  title,
  subtitle,
  backTo,
  onBack,
  rightSlot,
  bg = 'var(--neo-canvas)',
}) => {
  const { go } = useApp();

  return (
    <header
      className="neo-header"
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        padding: '8px 16px',
        minHeight: '56px',
        background: bg,
        borderBottom: 'var(--border-card)',
        flex: 'none',
      }}
    >
      {(backTo || onBack) && (
        <button
          type="button"
          aria-label="Kembali"
          onClick={() => (onBack ? onBack() : backTo ? go(backTo) : undefined)}
          className="neo-pressable"
          style={{
            width: '44px',
            height: '44px',
            borderRadius: '12px',
            border: 'var(--border-ctl)',
            background: '#FFFFFF',
            display: 'grid',
            placeItems: 'center',
            flex: 'none',
          }}
        >
          <ArrowLeft size={20} strokeWidth={2.75} />
        </button>
      )}
      <div style={{ flex: 1, minWidth: 0 }}>
        <h1
          className="truncate"
          style={{
            margin: 0,
            fontSize: '18px',
            fontWeight: 900,
            letterSpacing: '-0.025em',
            lineHeight: 1.2,
          }}
        >
          {title}
        </h1>
        {subtitle && (
          <p
            className="truncate"
            style={{
              margin: '2px 0 0',
              fontSize: '12px',
              fontWeight: 600,
              color: 'var(--neo-muted)',
            }}
          >
            {subtitle}
          </p>
        )}
      </div>
      {rightSlot}
    </header>
  );
};
