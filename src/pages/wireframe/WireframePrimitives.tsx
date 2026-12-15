import React from 'react';

interface WfPlaceholderProps {
  label: string;
  height: number | string;
  width?: number | string;
  rounded?: boolean;
  crosshair?: boolean;
}

export const WfPlaceholder: React.FC<WfPlaceholderProps> = ({
  label,
  height,
  width = '100%',
  rounded = false,
  crosshair = true,
}) => (
  <div
    style={{
      width,
      height,
      border: '1.5px solid #111827',
      borderRadius: rounded ? '9999px' : '10px',
      background: '#F3F4F6',
      position: 'relative',
      overflow: 'hidden',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexShrink: 0,
    }}
  >
    {crosshair && (
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        aria-hidden="true"
        style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
      >
        <line x1="0" y1="0" x2="100" y2="100" stroke="#9CA3AF" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
        <line x1="100" y1="0" x2="0" y2="100" stroke="#9CA3AF" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
      </svg>
    )}
    <span
      style={{
        position: 'relative',
        zIndex: 1,
        background: '#FFFFFF',
        border: '1.5px solid #111827',
        borderRadius: '6px',
        padding: '2px 7px',
        fontSize: '11px',
        fontWeight: 700,
        color: '#111827',
        textAlign: 'center',
        lineHeight: 1.2,
      }}
    >
      {label}
    </span>
  </div>
);

interface WfPhoneFrameProps {
  idLabel: string;
  stateTag?: string;
  noteTitle: string;
  noteItems: string[];
  children: React.ReactNode;
}

export const WfPhoneFrame: React.FC<WfPhoneFrameProps> = ({
  idLabel,
  stateTag,
  noteTitle,
  noteItems,
  children,
}) => (
  <div className="wf-frame-col">
    <div className="wf-frame-label">
      <span>{idLabel}</span>
      {stateTag && (
        <span
          style={{
            fontSize: '11px',
            fontWeight: 700,
            padding: '2px 8px',
            borderRadius: '6px',
            border: '1.5px solid #111827',
            background: '#FFFFFF',
            color: '#111827',
          }}
        >
          {stateTag}
        </span>
      )}
    </div>

    <div className="wf-phone">
      <div className="wf-statusbar">
        <span>9:41</span>
        <span>5G • 100%</span>
      </div>
      {children}
    </div>

    <div className="wf-annotation">
      <strong style={{ fontSize: '12px', fontWeight: 800, color: '#111827' }}>{noteTitle}</strong>
      <ul style={{ margin: 0, paddingLeft: '16px', display: 'flex', flexDirection: 'column', gap: '3px' }}>
        {noteItems.map((item) => (
          <li key={item} style={{ fontSize: '11.5px', fontWeight: 500, color: '#111827', lineHeight: 1.35 }}>
            {item}
          </li>
        ))}
      </ul>
    </div>
  </div>
);

export const WfFlowArrow: React.FC<{ label?: string }> = ({ label }) => (
  <div className="wf-arrow-gap" aria-hidden="true">
    <svg width="56" height="24" viewBox="0 0 56 24" fill="none">
      <line x1="2" y1="12" x2="48" y2="12" stroke="#111827" strokeWidth="2" />
      <polyline points="41,5 50,12 41,19" fill="none" stroke="#111827" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
    {label && (
      <span
        style={{
          fontSize: '11px',
          fontWeight: 700,
          color: '#111827',
          background: '#FFFFFF',
          border: '1.5px solid #111827',
          borderRadius: '6px',
          padding: '2px 6px',
          textAlign: 'center',
          maxWidth: '76px',
          lineHeight: 1.2,
        }}
      >
        {label}
      </span>
    )}
  </div>
);

interface WfTopHeaderProps {
  title: string;
  subtitle?: string;
  showBack?: boolean;
  rightText?: string;
}

export const WfTopHeader: React.FC<WfTopHeaderProps> = ({
  title,
  subtitle,
  showBack = false,
  rightText,
}) => (
  <div className="wf-topbar">
    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', minWidth: 0, flex: 1 }}>
      {showBack && (
        <span
          style={{
            width: '34px',
            height: '34px',
            borderRadius: '8px',
            border: '1.5px solid #111827',
            background: '#F3F4F6',
            display: 'grid',
            placeItems: 'center',
            fontSize: '14px',
            fontWeight: 700,
            flexShrink: 0,
          }}
        >
          ←
        </span>
      )}
      <div style={{ minWidth: 0 }}>
        <strong style={{ fontSize: '15px', fontWeight: 800, display: 'block', color: '#111827' }}>
          {title}
        </strong>
        {subtitle && (
          <span style={{ fontSize: '11.5px', fontWeight: 500, color: '#9CA3AF', display: 'block' }}>
            {subtitle}
          </span>
        )}
      </div>
    </div>
    {rightText && <span className="wf-chip">{rightText}</span>}
  </div>
);

export const WfBottomNav: React.FC<{ role: 'ortu' | 'anak'; activeIdx: number }> = ({
  role,
  activeIdx,
}) => {
  const tabs =
    role === 'ortu'
      ? ['Ringkasan', 'Permintaan', 'Limit', 'Profil']
      : ['Beranda', 'Riwayat', 'Tabungan', 'Profil'];

  return (
    <div className="wf-bottom-nav">
      {tabs.map((tab, idx) => {
        const active = idx === activeIdx;
        return (
          <div
            key={tab}
            style={{
              minHeight: '44px',
              borderRadius: '10px',
              border: '1.5px solid #111827',
              background: active ? '#111827' : '#FFFFFF',
              color: active ? '#FFFFFF' : '#111827',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '2px',
              fontSize: '11px',
              fontWeight: 700,
            }}
          >
            <span>{active ? '[●]' : '[ ]'}</span>
            <span>{tab}</span>
          </div>
        );
      })}
    </div>
  );
};

interface WfTxRowProps {
  brandLabel?: string;
  title: string;
  subtitle: string;
  amount: string;
  status: string;
}

export const WfTxRow: React.FC<WfTxRowProps> = ({
  brandLabel = '[Brand]',
  title,
  subtitle,
  amount,
  status,
}) => (
  <div
    style={{
      display: 'flex',
      alignItems: 'center',
      gap: '10px',
      padding: '8px 10px',
      borderRadius: '10px',
      border: '1.5px solid #111827',
      background: '#FFFFFF',
    }}
  >
    <WfPlaceholder label={brandLabel} width={52} height={34} crosshair />
    <div style={{ flex: 1, minWidth: 0 }}>
      <strong style={{ fontSize: '12.5px', fontWeight: 700, display: 'block', color: '#111827' }}>
        {title}
      </strong>
      <span style={{ fontSize: '11px', fontWeight: 500, color: '#9CA3AF', display: 'block' }}>
        {subtitle}
      </span>
    </div>
    <div style={{ textAlign: 'right', flexShrink: 0 }}>
      <strong style={{ fontSize: '12.5px', fontWeight: 800, display: 'block', color: '#111827', fontVariantNumeric: 'tabular-nums' }}>
        {amount}
      </strong>
      <span style={{ fontSize: '11px', fontWeight: 700, color: '#9CA3AF' }}>{status}</span>
    </div>
  </div>
);

export const WfToggle: React.FC<{ on: boolean }> = ({ on }) => (
  <span
    className="wf-toggle"
    style={{
      background: on ? '#111827' : '#F3F4F6',
      justifyContent: on ? 'flex-end' : 'flex-start',
    }}
  >
    <span
      style={{
        width: '17px',
        height: '17px',
        borderRadius: '50%',
        border: '1.5px solid #111827',
        background: '#FFFFFF',
        display: 'block',
      }}
    />
  </span>
);
