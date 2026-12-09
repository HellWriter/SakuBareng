import React from 'react';
import {
  BellRing,
  Clock,
  Home,
  ShieldCheck,
  Target,
  User,
} from 'lucide-react';
import { ScreenId, UserRole } from '../../types/sakubareng';
import { useApp } from '../../state/AppContext';

interface NeoBottomNavProps {
  role: UserRole;
  current: ScreenId;
}

export const NeoBottomNav: React.FC<NeoBottomNavProps> = ({ role, current }) => {
  const { go, requests, selectedChildId } = useApp();

  const pendingForSelected = requests.filter(
    (r) => r.childId === selectedChildId && r.status === 'Menunggu'
  ).length;

  type NavTab = { id: ScreenId; label: string; icon: React.ReactNode; badge?: number };

  const anakTabs: NavTab[] = [
    { id: 'A1', label: 'Beranda', icon: <Home size={18} strokeWidth={2.5} /> },
    { id: 'A2', label: 'Riwayat', icon: <Clock size={18} strokeWidth={2.5} /> },
    { id: 'A9', label: 'Tabungan', icon: <Target size={18} strokeWidth={2.5} /> },
    { id: 'A4', label: 'Profil', icon: <User size={18} strokeWidth={2.5} /> },
  ];

  const ortuTabs: NavTab[] = [
    { id: 'B1', label: 'Ringkasan', icon: <Home size={18} strokeWidth={2.5} /> },
    {
      id: 'B6',
      label: 'Permintaan',
      icon: <BellRing size={18} strokeWidth={2.5} />,
      badge: pendingForSelected,
    },
    { id: 'B9', label: 'Limit', icon: <ShieldCheck size={18} strokeWidth={2.5} /> },
    { id: 'B5', label: 'Profil', icon: <User size={18} strokeWidth={2.5} /> },
  ];

  const tabs = role === 'anak' ? anakTabs : ortuTabs;
  const activeBg = role === 'anak' ? 'var(--neo-lime)' : 'var(--neo-violet)';

  return (
    <nav
      aria-label="Navigasi Utama"
      style={{
        flex: 'none',
        background: 'var(--neo-surface)',
        borderTop: 'var(--border-card)',
        padding: '6px 8px calc(8px + env(safe-area-inset-bottom, 0px))',
        display: 'grid',
        gridTemplateColumns: 'repeat(4, 1fr)',
        gap: '4px',
      }}
    >
      {tabs.map((tab) => {
        const active = tab.id === current;
        return (
          <button
            key={tab.id}
            type="button"
            aria-current={active ? 'page' : undefined}
            onClick={() => go(tab.id)}
            className="neo-pressable"
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '4px',
              minHeight: '48px',
              padding: '6px 4px',
              borderRadius: '12px',
              border: active ? '2px solid #000000' : '2px solid transparent',
              background: active ? activeBg : 'transparent',
              position: 'relative',
            }}
          >
            <div style={{ position: 'relative', display: 'grid', placeItems: 'center' }}>
              {tab.icon}
              {tab.badge && tab.badge > 0 ? (
                <span
                  className="tabular-nums"
                  aria-label={`${tab.badge} permintaan menunggu`}
                  style={{
                    position: 'absolute',
                    top: '-6px',
                    right: '-12px',
                    minWidth: '18px',
                    height: '18px',
                    padding: '0 4px',
                    borderRadius: '9999px',
                    background: 'var(--neo-orange)',
                    color: '#000000',
                    border: '2px solid #000000',
                    fontSize: '11px',
                    fontWeight: 900,
                    display: 'grid',
                    placeItems: 'center',
                    lineHeight: 1,
                  }}
                >
                  {tab.badge}
                </span>
              ) : null}
            </div>
            <span style={{ fontSize: '11px', fontWeight: active ? 800 : 700, whiteSpace: 'nowrap' }}>
              {tab.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
};
