import React, { useId } from 'react';
import { ChevronDown } from 'lucide-react';

interface NeoInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  rightHint?: string;
  onRightAction?: () => void;
}

export const NeoInput: React.FC<NeoInputProps> = ({
  label,
  rightHint,
  onRightAction,
  style,
  ...rest
}) => {
  const inputId = useId();

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
        <label htmlFor={inputId} style={{ fontSize: '12px', fontWeight: 700 }}>
          {label}
        </label>
        {rightHint &&
          (onRightAction ? (
            <button
              type="button"
              onClick={onRightAction}
              className="neo-pressable neo-hit-44"
              style={{
                fontSize: '12px',
                fontWeight: 800,
                color: 'var(--neo-ink)',
                textDecoration: 'underline',
                padding: '4px 0',
              }}
            >
              {rightHint}
            </button>
          ) : (
            <span style={{ fontSize: '11.5px', fontWeight: 700, color: 'var(--neo-muted)' }}>
              {rightHint}
            </span>
          ))}
      </div>
      <input
        id={inputId}
        {...rest}
        style={{
          height: '48px',
          width: '100%',
          padding: '0 12px',
          borderRadius: 'var(--r-input)',
          border: 'var(--border-card)',
          background: 'var(--neo-surface)',
          fontSize: '14px',
          fontWeight: 700,
          ...style,
        }}
      />
    </div>
  );
};

interface SelectOption<T extends string> {
  label: string;
  value: T;
}

interface NeoSelectProps<T extends string> {
  label?: string;
  ariaLabel?: string;
  value: T;
  options: SelectOption<T>[];
  onChange: (val: T) => void;
}

export function NeoSelect<T extends string>({
  label,
  ariaLabel,
  value,
  options,
  onChange,
}: NeoSelectProps<T>) {
  const selectId = useId();
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
      {label && (
        <label htmlFor={selectId} style={{ fontSize: '12px', fontWeight: 700 }}>
          {label}
        </label>
      )}
      <div style={{ position: 'relative' }}>
        <select
          id={selectId}
          aria-label={ariaLabel || label}
          value={value}
          onChange={(e) => onChange(e.target.value as T)}
          style={{
            height: '44px',
            width: '100%',
            padding: '0 38px 0 12px',
            borderRadius: 'var(--r-input)',
            border: 'var(--border-card)',
            background: 'var(--neo-surface)',
            color: 'var(--neo-ink)',
            fontFamily: 'inherit',
            fontSize: '13px',
            fontWeight: 800,
            appearance: 'none',
            WebkitAppearance: 'none',
            cursor: 'pointer',
          }}
        >
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        <ChevronDown
          size={17}
          strokeWidth={2.75}
          aria-hidden="true"
          style={{
            position: 'absolute',
            right: '12px',
            top: '50%',
            transform: 'translateY(-50%)',
            pointerEvents: 'none',
            color: 'var(--neo-ink)',
          }}
        />
      </div>
    </div>
  );
}

export const MAX_RUPIAH_INPUT = 99_999_999; // 8 digits max (< Rp 100 juta)

interface NeoCurrencyInputProps {
  label: string;
  value: number;
  onChange: (val: number) => void;
  rightTag?: string;
  accentBg?: string;
}

export const NeoCurrencyInput: React.FC<NeoCurrencyInputProps> = ({
  label,
  value,
  onChange,
  rightTag,
  accentBg = 'var(--neo-surface)',
}) => {
  const inputId = useId();
  const formatted = value > 0 ? value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.') : '';

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
        <label htmlFor={inputId} style={{ fontSize: '12px', fontWeight: 700 }}>
          {label}
        </label>
        {rightTag && (
          <span style={{ fontSize: '11.5px', fontWeight: 800, color: 'var(--neo-ink)' }}>
            {rightTag}
          </span>
        )}
      </div>
      <div
        style={{
          height: '52px',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          padding: '0 12px',
          borderRadius: 'var(--r-input)',
          border: 'var(--border-card)',
          background: accentBg,
        }}
      >
        <span style={{ fontWeight: 900, fontSize: '15px' }}>Rp</span>
        <input
          id={inputId}
          type="text"
          inputMode="numeric"
          maxLength={10}
          value={formatted}
          placeholder="0"
          onChange={(e) => {
            const raw = e.target.value.replace(/\D/g, '').slice(0, 8);
            const parsed = raw ? Math.min(MAX_RUPIAH_INPUT, parseInt(raw, 10)) : 0;
            onChange(parsed);
          }}
          className="tabular-nums"
          style={{
            border: 0,
            background: 'transparent',
            outline: 'none',
            width: '100%',
            fontSize: '18px',
            fontWeight: 800,
            letterSpacing: '-0.02em',
          }}
        />
      </div>
    </div>
  );
};

interface NeoTextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
}

export const NeoTextarea: React.FC<NeoTextareaProps> = ({ label, style, ...rest }) => {
  const areaId = useId();
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
      <label htmlFor={areaId} style={{ fontSize: '12px', fontWeight: 700 }}>
        {label}
      </label>
      <textarea
        id={areaId}
        {...rest}
        style={{
          minHeight: '76px',
          width: '100%',
          padding: '12px',
          borderRadius: 'var(--r-input)',
          border: 'var(--border-card)',
          background: 'var(--neo-surface)',
          fontSize: '13.5px',
          fontWeight: 600,
          lineHeight: 1.4,
          resize: 'vertical',
          ...style,
        }}
      />
    </div>
  );
};

interface QuickChipOption<T extends string | number> {
  label: string;
  value: T;
  icon?: React.ReactNode;
}

interface NeoQuickChipsProps<T extends string | number> {
  options: QuickChipOption<T>[];
  selected: T;
  onSelect: (val: T) => void;
  activeColor?: string;
  compact?: boolean;
  ariaLabel?: string;
}

export function NeoQuickChips<T extends string | number>({
  options,
  selected,
  onSelect,
  activeColor = 'var(--neo-ink)',
  compact = false,
  ariaLabel,
}: NeoQuickChipsProps<T>) {
  const isDarkBg = activeColor === 'var(--neo-ink)' || activeColor === '#000000';
  return (
    <div
      role="group"
      aria-label={ariaLabel}
      style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}
    >
      {options.map((opt) => {
        const active = opt.value === selected;
        return (
          <button
            key={String(opt.value)}
            type="button"
            aria-pressed={active}
            onClick={() => onSelect(opt.value)}
            className="neo-pressable neo-hit-44 tabular-nums"
            style={{
              minHeight: compact ? '36px' : '44px',
              padding: compact ? '6px 10px' : '8px 14px',
              borderRadius: 'var(--r-pill)',
              border: 'var(--border-ctl)',
              background: active ? activeColor : 'var(--neo-surface)',
              color: active && isDarkBg ? '#FFFFFF' : 'var(--neo-ink)',
              fontSize: '12px',
              fontWeight: 800,
              whiteSpace: 'nowrap',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '6px',
            }}
          >
            {opt.icon}
            <span>{opt.label}</span>
          </button>
        );
      })}
    </div>
  );
}
