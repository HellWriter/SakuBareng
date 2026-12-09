import React from 'react';
import { Minus, Plus } from 'lucide-react';
import { formatRp } from '../../state/mockData';

interface NeoToggleProps {
  checked: boolean;
  onChange: () => void;
  ariaLabel: string;
}

export const NeoToggle: React.FC<NeoToggleProps> = ({ checked, onChange, ariaLabel }) => (
  <button
    type="button"
    role="switch"
    aria-checked={checked}
    aria-label={ariaLabel}
    onClick={onChange}
    className="neo-pressable"
    style={{
      minWidth: '48px',
      minHeight: '44px',
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      flex: 'none',
    }}
  >
    <span
      style={{
        width: '48px',
        height: '28px',
        borderRadius: 'var(--r-pill)',
        border: 'var(--border-ctl)',
        background: checked ? 'var(--neo-lime)' : 'var(--neo-grey)',
        position: 'relative',
        display: 'block',
        transition: 'background 140ms ease',
      }}
    >
      <span
        style={{
          position: 'absolute',
          top: '2px',
          left: checked ? '22px' : '2px',
          width: '20px',
          height: '20px',
          borderRadius: '50%',
          background: checked ? '#000000' : '#FFFFFF',
          border: '2px solid #000000',
          transition: 'left 140ms ease, background 140ms ease',
        }}
      />
    </span>
  </button>
);

interface NeoStepperProps {
  value: number;
  step: number;
  min: number;
  max: number;
  onChange: (next: number) => void;
  label?: string;
}

export const NeoStepper: React.FC<NeoStepperProps> = ({
  value,
  step,
  min,
  max,
  onChange,
  label,
}) => (
  <div
    role="group"
    aria-label={label}
    style={{
      display: 'inline-flex',
      alignItems: 'center',
      gap: '8px',
      background: 'var(--neo-grey)',
      border: 'var(--border-ctl)',
      borderRadius: 'var(--r-pill)',
      padding: '4px',
      minHeight: '40px',
      flexShrink: 0,
    }}
  >
    <button
      type="button"
      aria-label={label ? `Kurangi ${label}` : 'Kurangi nominal'}
      disabled={value <= min}
      onClick={() => onChange(Math.max(min, value - step))}
      className="neo-pressable neo-hit-44"
      style={{
        width: '32px',
        height: '32px',
        borderRadius: '50%',
        border: '2px solid #000000',
        background: '#FFFFFF',
        display: 'grid',
        placeItems: 'center',
      }}
    >
      <Minus size={14} strokeWidth={3} />
    </button>
    <span
      className="tabular-nums"
      style={{
        minWidth: '76px',
        textAlign: 'center',
        fontSize: '12px',
        fontWeight: 800,
        whiteSpace: 'nowrap',
      }}
    >
      {formatRp(value)}
    </span>
    <button
      type="button"
      aria-label={label ? `Tambah ${label}` : 'Tambah nominal'}
      disabled={value >= max}
      onClick={() => onChange(Math.min(max, value + step))}
      className="neo-pressable neo-hit-44"
      style={{
        width: '32px',
        height: '32px',
        borderRadius: '50%',
        border: '2px solid #000000',
        background: 'var(--neo-lime)',
        display: 'grid',
        placeItems: 'center',
      }}
    >
      <Plus size={14} strokeWidth={3} />
    </button>
  </div>
);
