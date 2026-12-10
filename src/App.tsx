import React, { useEffect, useRef, useState } from 'react';
import {
  Delete,
  Fingerprint,
  KeyRound,
  Lock,
  LogOut,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react';
import { NeoBadge, NeoButton, NeoSplitBadge } from './components/neo';
import { AuthScreens } from './screens/auth/AuthScreens';
import { AnakScreens } from './screens/anak/AnakScreens';
import { OrtuScreens } from './screens/ortu/OrtuScreens';
import { ServiceScreens } from './screens/services/ServiceScreens';
import { AppProvider, useApp } from './state/AppContext';
import { formatRp } from './state/mockData';
import { ChildId, ScreenId } from './types/sakubareng';

const SCREEN_GROUPS: {
  label: string;
  color: string;
  items: { id: ScreenId; name: string }[];
}[] = [
  {
    label: 'Onboarding & Keluarga (C)',
    color: 'var(--neo-mint)',
    items: [
      { id: 'C1', name: 'Selamat Datang' },
      { id: 'C2', name: 'Masuk' },
      { id: 'C3', name: 'Pilih Peran' },
      { id: 'C4', name: 'Buat Keluarga' },
      { id: 'C5', name: 'Kode Keluarga' },
      { id: 'C6', name: 'Aturan Awal' },
      { id: 'C7', name: 'Gabung Keluarga' },
      { id: 'C8', name: 'Menunggu' },
    ],
  },
  {
    label: 'Mode Anak / Mahasiswa (A)',
    color: 'var(--neo-lime)',
    items: [
      { id: 'A1', name: 'Beranda' },
      { id: 'A2', name: 'Riwayat' },
      { id: 'A3', name: 'Unggah Struk' },
      { id: 'A4', name: 'Profil' },
      { id: 'A5', name: 'Bayar QRIS' },
      { id: 'A6', name: 'QRIS Sukses' },
      { id: 'A7', name: 'Transfer' },
      { id: 'A8', name: 'Transfer Sukses' },
      { id: 'A9', name: 'Tabungan' },
      { id: 'A10', name: 'Setor' },
      { id: 'A11', name: 'Tujuan Baru' },
      { id: 'A12', name: 'Minta Uang' },
      { id: 'A13', name: 'Terkirim' },
      { id: 'A14', name: 'Statistik' },
      { id: 'A15', name: 'Bayar VA' },
    ],
  },
  {
    label: 'Mode Orang Tua (B)',
    color: 'var(--neo-violet)',
    items: [
      { id: 'B1', name: 'Ringkasan' },
      { id: 'B2', name: 'Kirim Saku' },
      { id: 'B3', name: 'Aktivitas Anak' },
      { id: 'B4', name: 'Detail Struk' },
      { id: 'B5', name: 'Profil' },
      { id: 'B6', name: 'Permintaan' },
      { id: 'B7', name: 'Disetujui' },
      { id: 'B8', name: 'Tolak' },
      { id: 'B9', name: 'Atur Limit' },
      { id: 'B10', name: 'Top-Up Saldo' },
      { id: 'B11', name: 'Metode Bayar' },
      { id: 'B12', name: 'Statistik' },
    ],
  },
  {
    label: 'Layanan Transaksi (S)',
    color: 'var(--neo-yellow)',
    items: [
      { id: 'S1', name: 'Bayar Tagihan' },
      { id: 'S2', name: 'Beli Pulsa' },
      { id: 'S3', name: 'Split Bill' },
      { id: 'S4', name: 'Gift Keluarga' },
      { id: 'S5', name: 'Transfer E-Wallet' },
    ],
  },
];

const PrototypeShell: React.FC = () => {
  const {
    screen,
    go,
    toast,
    resetDemo,
    family,
    childrenMap,
    activeAnakId,
    setActiveAnakId,
    selectedChildId,
    setSelectedChildId,
    requests,
    transactions,
    pendingAuth,
    cancelPendingAuth,
    completeBiometricAuth,
    confirmPinAuth,
    receiptModalTxId,
    setReceiptModalTxId,
    logoutConfirmOpen,
    setLogoutConfirmOpen,
  } = useApp();

  const [authMode, setAuthMode] = useState<'biometric' | 'pin'>('pin');
  const [bioScanning, setBioScanning] = useState(false);
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState<string | null>(null);
  const bioTimerRef = useRef<number | null>(null);

  useEffect(() => {
    if (bioTimerRef.current) {
      window.clearTimeout(bioTimerRef.current);
      bioTimerRef.current = null;
    }
    setPinInput('');
    setPinError(null);
    setBioScanning(false);
    if (pendingAuth) {
      setAuthMode(pendingAuth.initialMode);
    }
    return () => {
      if (bioTimerRef.current) {
        window.clearTimeout(bioTimerRef.current);
        bioTimerRef.current = null;
      }
    };
  }, [pendingAuth]);

  const currentMeta =
    SCREEN_GROUPS.flatMap((g) => g.items).find((i) => i.id === screen) || {
      id: screen,
      name: '',
    };

  const pendingCount = requests.filter((r) => r.status === 'Menunggu').length;
  const receiptTx = receiptModalTxId
    ? transactions.find((t) => t.id === receiptModalTxId) || null
    : null;

  const triggerBiometricScan = () => {
    if (!pendingAuth || bioScanning) return;
    setBioScanning(true);
    bioTimerRef.current = window.setTimeout(() => {
      bioTimerRef.current = null;
      setBioScanning(false);
      completeBiometricAuth();
    }, 650);
  };

  const submitPin = (candidate: string) => {
    if (!pendingAuth) return;
    const ok = confirmPinAuth(candidate);
    if (!ok) {
      setPinError(
        pendingAuth.actorRole === 'ortu'
          ? 'PIN salah. Masukkan 6 digit PIN Orang Tua yang benar.'
          : 'PIN salah. Masukkan 6 digit PIN keamanan kamu yang benar.'
      );
      setPinInput('');
    }
  };

  const handlePinDigit = (digit: string) => {
    if (pinInput.length >= 6) return;
    const next = pinInput + digit;
    setPinError(null);
    setPinInput(next);
    if (next.length === 6) {
      submitPin(next);
    }
  };

  const handlePinBackspace = () => {
    setPinError(null);
    setPinInput((prev) => prev.slice(0, -1));
  };

  const renderScreen = () => {
    if (screen.startsWith('C')) return <AuthScreens />;
    if (screen.startsWith('A')) return <AnakScreens />;
    if (screen.startsWith('S')) return <ServiceScreens />;
    return <OrtuScreens />;
  };

  const statusBg = screen === 'C1' ? 'var(--neo-mint)' : 'var(--neo-canvas)';
  const currentChildFocus: ChildId = screen.startsWith('B') ? selectedChildId : activeAnakId;

  return (
    <div className="neo-stage">
      {/* External QA & Demo Controller (Separated cleanly from Production Mobile Frame) */}
      <aside className="neo-sidebar" aria-label="Panel Kontrol Prototipe">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
          <div>
            <div style={{ fontSize: '19px', fontWeight: 900, letterSpacing: '-0.03em' }}>
              SakuBareng
            </div>
            <div style={{ fontSize: '12px', fontWeight: 700, color: 'var(--neo-muted)' }}>
              Panel QA & Navigasi Layar
            </div>
          </div>
          <NeoSplitBadge left="40" right="LAYAR" color="lime" />
        </div>

        {/* Role Quick Jump */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
          <NeoButton variant={screen.startsWith('A') ? 'primary' : 'mint'} size="sm" onClick={() => go('A1')}>
            Mode Anak
          </NeoButton>
          <NeoButton variant={screen.startsWith('B') ? 'primary' : 'yellow'} size="sm" onClick={() => go('B1')}>
            Mode Ortu {pendingCount > 0 ? `(${pendingCount})` : ''}
          </NeoButton>
        </div>

        {/* Active Child Persona Switcher */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          <div style={{ fontSize: '11px', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            Akun Anak Aktif
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
            {(['raka', 'nayla'] as ChildId[]).map((cid) => {
              const c = childrenMap[cid];
              const active = currentChildFocus === cid;
              return (
                <button
                  key={cid}
                  type="button"
                  aria-pressed={active}
                  onClick={() => {
                    setActiveAnakId(cid);
                    setSelectedChildId(cid);
                  }}
                  className="neo-pressable"
                  style={{
                    minHeight: '40px',
                    padding: '6px 10px',
                    borderRadius: '12px',
                    border: '2px solid #000000',
                    background: active ? 'var(--neo-ink)' : '#FFFFFF',
                    color: active ? '#FFFFFF' : '#000000',
                    fontSize: '12px',
                    fontWeight: 800,
                    display: 'grid',
                    placeItems: 'center',
                    textAlign: 'center',
                  }}
                >
                  {c.name} ({c.level})
                </button>
              );
            })}
          </div>
        </div>

        {/* QA Credentials Info */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '8px',
            padding: '8px 12px',
            borderRadius: '12px',
            border: '2px solid #000000',
            background: 'var(--neo-canvas)',
            fontSize: '11.5px',
            fontWeight: 800,
          }}
        >
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
            <KeyRound size={14} strokeWidth={2.75} />
            <span>Kode: {family.familyCode}</span>
          </span>
          <span className="tabular-nums">PIN: {family.approvalPin}</span>
        </div>

        {/* Screen Navigator Pills */}
        {SCREEN_GROUPS.map((grp) => (
          <div key={grp.label} style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <div style={{ fontSize: '11px', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              {grp.label}
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
              {grp.items.map((item) => {
                const active = item.id === screen;
                return (
                  <button
                    key={item.id}
                    type="button"
                    title={`${item.id} — ${item.name}`}
                    aria-current={active ? 'true' : undefined}
                    onClick={() => go(item.id)}
                    className="neo-pressable"
                    style={{
                      minHeight: '32px',
                      padding: '4px 10px',
                      borderRadius: '9999px',
                      border: '2px solid #000000',
                      background: active ? grp.color : '#FFFFFF',
                      fontSize: '11.5px',
                      fontWeight: 800,
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      textAlign: 'center',
                    }}
                  >
                    {item.id}
                  </button>
                );
              })}
            </div>
          </div>
        ))}

        <NeoButton
          variant="secondary"
          size="sm"
          icon={<RotateCcw size={15} strokeWidth={2.75} />}
          onClick={resetDemo}
        >
          Reset Data Awal
        </NeoButton>
      </aside>

      {/* Production Mobile Viewport */}
      <main className="neo-phone-wrap">
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap', justifyContent: 'center' }}>
          <NeoBadge color="black">{currentMeta.id}</NeoBadge>
          <NeoBadge color="white">{currentMeta.name}</NeoBadge>
        </div>

        <div className="neo-phone-shell">
          <div className="neo-statusbar" style={{ background: statusBg }}>
            <span>9:41</span>
            <span>5G • 100%</span>
          </div>

          {toast && (
            <div className="neo-toast" role="status" aria-live="polite">
              <Sparkles size={16} strokeWidth={2.75} style={{ flexShrink: 0 }} />
              <span>{toast}</span>
            </div>
          )}

          {renderScreen()}

          {/* Modal 1: Unified Biometric & 6-Digit PIN Transaction Verification */}
          {pendingAuth && (
            <div
              className="neo-modal-backdrop"
              role="dialog"
              aria-modal="true"
              aria-labelledby="auth-modal-title"
            >
              <div className="neo-modal-card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', minWidth: 0 }}>
                    <span
                      style={{
                        width: '36px',
                        height: '36px',
                        borderRadius: '10px',
                        border: '2px solid #000',
                        background: authMode === 'biometric' ? 'var(--neo-mint)' : 'var(--neo-violet)',
                        display: 'grid',
                        placeItems: 'center',
                        flexShrink: 0,
                      }}
                    >
                      {authMode === 'biometric' ? (
                        <Fingerprint size={18} strokeWidth={2.75} />
                      ) : (
                        <Lock size={17} strokeWidth={2.75} />
                      )}
                    </span>
                    <div style={{ minWidth: 0 }}>
                      <strong id="auth-modal-title" className="truncate" style={{ fontSize: '15px', fontWeight: 900, display: 'block' }}>
                        {authMode === 'biometric' ? 'Verifikasi Biometrik' : 'Masukkan PIN Keamanan'}
                      </strong>
                      <span className="truncate" style={{ fontSize: '11.5px', fontWeight: 600, color: 'var(--neo-muted)', display: 'block' }}>
                        Konfirmasi transaksi {pendingAuth.actorLabel}
                      </span>
                    </div>
                  </div>
                  <button
                    type="button"
                    aria-label="Tutup dialog verifikasi"
                    onClick={cancelPendingAuth}
                    className="neo-pressable"
                    style={{
                      width: '44px',
                      height: '44px',
                      borderRadius: '12px',
                      border: '2px solid #000',
                      background: '#FFFFFF',
                      display: 'grid',
                      placeItems: 'center',
                      flexShrink: 0,
                    }}
                  >
                    <X size={18} strokeWidth={2.75} />
                  </button>
                </div>

                <div
                  style={{
                    padding: '10px 12px',
                    borderRadius: '12px',
                    border: '2px solid #000',
                    background: 'var(--neo-yellow)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: '8px',
                  }}
                >
                  <span className="truncate" style={{ fontSize: '12px', fontWeight: 800, minWidth: 0 }}>
                    {pendingAuth.summaryTitle}
                  </span>
                  <strong className="tabular-nums" style={{ fontSize: '15px', fontWeight: 900, flexShrink: 0 }}>
                    {formatRp(pendingAuth.amount)}
                  </strong>
                </div>

                {authMode === 'biometric' ? (
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px', paddingTop: '4px' }}>
                    <button
                      type="button"
                      onClick={triggerBiometricScan}
                      disabled={bioScanning}
                      aria-label="Pindai sidik jari atau Face ID"
                      className="neo-pressable"
                      style={{
                        width: '76px',
                        height: '76px',
                        borderRadius: '9999px',
                        border: '2.5px solid #000000',
                        background: bioScanning ? 'var(--neo-lime)' : 'var(--neo-mint)',
                        display: 'grid',
                        placeItems: 'center',
                        cursor: bioScanning ? 'wait' : 'pointer',
                      }}
                    >
                      {bioScanning ? (
                        <ShieldCheck size={36} strokeWidth={2.5} />
                      ) : (
                        <Fingerprint size={36} strokeWidth={2.5} />
                      )}
                    </button>

                    <div style={{ textAlign: 'center' }}>
                      <strong style={{ display: 'block', fontSize: '13.5px', fontWeight: 900 }}>
                        {bioScanning ? 'Memverifikasi biometrik...' : 'Sidik Jari / Face ID Siap'}
                      </strong>
                      <span style={{ fontSize: '11.5px', fontWeight: 600, color: 'var(--neo-muted)' }}>
                        {bioScanning
                          ? 'Mohon tunggu sebentar hingga otorisasi selesai'
                          : 'Tekan sensor di atas atau tombol di bawah untuk menyetujui'}
                      </span>
                    </div>

                    <NeoButton
                      variant="primary"
                      size="md"
                      disabled={bioScanning}
                      icon={<Fingerprint size={18} strokeWidth={2.5} />}
                      onClick={triggerBiometricScan}
                    >
                      {bioScanning ? 'Memindai...' : 'Pindai Sidik Jari / Face ID'}
                    </NeoButton>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', width: '100%' }}>
                      <NeoButton
                        variant="secondary"
                        size="sm"
                        disabled={bioScanning}
                        icon={<Lock size={15} strokeWidth={2.5} />}
                        onClick={() => {
                          setPinInput('');
                          setPinError(null);
                          setAuthMode('pin');
                        }}
                      >
                        Gunakan PIN
                      </NeoButton>
                      <NeoButton
                        variant="danger"
                        size="sm"
                        disabled={bioScanning}
                        onClick={cancelPendingAuth}
                      >
                        Batal
                      </NeoButton>
                    </div>
                  </div>
                ) : (
                  <>
                    {/* 6-Digit PIN Boxes */}
                    <div
                      aria-label={`PIN terisi ${pinInput.length} dari 6 digit`}
                      style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(6, 1fr)',
                        gap: '8px',
                      }}
                    >
                      {Array.from({ length: 6 }).map((_, idx) => {
                        const filled = idx < pinInput.length;
                        return (
                          <div
                            key={idx}
                            style={{
                              height: '44px',
                              borderRadius: '10px',
                              border: '2px solid #000000',
                              background: filled ? 'var(--neo-lime)' : '#FFFFFF',
                              display: 'grid',
                              placeItems: 'center',
                              fontSize: '18px',
                              fontWeight: 900,
                            }}
                          >
                            {filled ? '●' : ''}
                          </div>
                        );
                      })}
                    </div>

                    {pinError && (
                      <div
                        role="alert"
                        style={{
                          padding: '8px 12px',
                          borderRadius: '10px',
                          border: '2px solid #000000',
                          background: '#FFE4D9',
                          fontSize: '11.5px',
                          fontWeight: 800,
                        }}
                      >
                        {pinError}
                      </div>
                    )}

                    {/* 3x4 Tactile Numeric Keypad (All Keys >= 44px) */}
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '8px' }}>
                      {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((d) => (
                        <button
                          key={d}
                          type="button"
                          onClick={() => handlePinDigit(d)}
                          className="neo-pressable"
                          style={{
                            minHeight: '48px',
                            borderRadius: '12px',
                            border: '2px solid #000000',
                            background: '#FFFFFF',
                            fontSize: '16px',
                            fontWeight: 900,
                            display: 'grid',
                            placeItems: 'center',
                            textAlign: 'center',
                          }}
                        >
                          {d}
                        </button>
                      ))}
                      <button
                        type="button"
                        onClick={() => {
                          setPinError(null);
                          setPinInput('');
                        }}
                        className="neo-pressable"
                        style={{
                          minHeight: '48px',
                          borderRadius: '12px',
                          border: '2px solid #000000',
                          background: 'var(--neo-grey)',
                          fontSize: '12px',
                          fontWeight: 800,
                          display: 'grid',
                          placeItems: 'center',
                          textAlign: 'center',
                        }}
                      >
                        Ulangi
                      </button>
                      <button
                        type="button"
                        onClick={() => handlePinDigit('0')}
                        className="neo-pressable"
                        style={{
                          minHeight: '48px',
                          borderRadius: '12px',
                          border: '2px solid #000000',
                          background: '#FFFFFF',
                          fontSize: '16px',
                          fontWeight: 900,
                          display: 'grid',
                          placeItems: 'center',
                          textAlign: 'center',
                        }}
                      >
                        0
                      </button>
                      <button
                        type="button"
                        aria-label="Hapus satu digit"
                        onClick={handlePinBackspace}
                        className="neo-pressable"
                        style={{
                          minHeight: '48px',
                          borderRadius: '12px',
                          border: '2px solid #000000',
                          background: 'var(--neo-grey)',
                          display: 'grid',
                          placeItems: 'center',
                          textAlign: 'center',
                        }}
                      >
                        <Delete size={18} strokeWidth={2.5} />
                      </button>
                    </div>

                    {pendingAuth.initialMode === 'biometric' && (
                      <NeoButton
                        variant="mint"
                        size="sm"
                        icon={<Fingerprint size={16} strokeWidth={2.5} />}
                        onClick={() => {
                          setPinError(null);
                          setPinInput('');
                          setAuthMode('biometric');
                        }}
                      >
                        Kembali ke Verifikasi Biometrik
                      </NeoButton>
                    )}
                  </>
                )}
              </div>
            </div>
          )}

          {/* Modal 2: Digital Receipt Viewer (Anak & Riwayat) */}
          {receiptTx && (
            <div
              className="neo-modal-backdrop"
              role="dialog"
              aria-modal="true"
              aria-labelledby="receipt-modal-title"
            >
              <div className="neo-modal-card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
                  <div>
                    <strong id="receipt-modal-title" style={{ fontSize: '16px', fontWeight: 900, display: 'block' }}>
                      Bukti Transaksi Digital
                    </strong>
                    <span style={{ fontSize: '11.5px', fontWeight: 600, color: 'var(--neo-muted)' }}>
                      {receiptTx.timeLabel} • {receiptTx.method}
                    </span>
                  </div>
                  <NeoBadge color="lime">Struk terlampir</NeoBadge>
                </div>

                <div className="neo-receipt">
                  <div style={{ textAlign: 'center', fontWeight: 900, fontSize: '13px' }}>
                    {receiptTx.title.toUpperCase()}
                  </div>
                  <div style={{ textAlign: 'center', fontSize: '11px', color: 'var(--neo-muted)' }}>
                    {receiptTx.merchantAddress || 'SakuBareng Keluarga • Indonesia'}
                  </div>
                  <hr />
                  {receiptTx.receiptItems ? (
                    receiptTx.receiptItems.map((it) => (
                      <div key={it.name} style={{ display: 'flex', justifyContent: 'space-between', gap: '8px' }}>
                        <span>
                          {it.name} x{it.qty}
                        </span>
                        <span className="tabular-nums">{formatRp(it.price)}</span>
                      </div>
                    ))
                  ) : (
                    <div style={{ display: 'flex', justifyContent: 'space-between', gap: '8px' }}>
                      <span>{receiptTx.subtitle}</span>
                      <span className="tabular-nums">{formatRp(receiptTx.amount)}</span>
                    </div>
                  )}
                  <hr />
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 900 }}>
                    <span>TOTAL</span>
                    <span className="tabular-nums">{formatRp(receiptTx.amount)}</span>
                  </div>
                  <div style={{ textAlign: 'center', fontSize: '11px', color: 'var(--neo-muted)', marginTop: '8px' }}>
                    No. {receiptTx.receiptNo || 'SB-DIGITAL-2026'}
                  </div>
                </div>

                <NeoButton variant="primary" size="sm" onClick={() => setReceiptModalTxId(null)}>
                  Tutup Bukti Transaksi
                </NeoButton>
              </div>
            </div>
          )}

          {/* Modal 3: Logout Confirmation */}
          {logoutConfirmOpen && (
            <div
              className="neo-modal-backdrop"
              role="dialog"
              aria-modal="true"
              aria-labelledby="logout-modal-title"
            >
              <div className="neo-modal-card">
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <span
                    style={{
                      width: '40px',
                      height: '40px',
                      borderRadius: '12px',
                      border: '2px solid #000',
                      background: 'var(--neo-orange)',
                      color: '#FFFFFF',
                      display: 'grid',
                      placeItems: 'center',
                      flexShrink: 0,
                    }}
                  >
                    <LogOut size={18} strokeWidth={2.75} />
                  </span>
                  <div>
                    <strong id="logout-modal-title" style={{ fontSize: '16px', fontWeight: 900, display: 'block' }}>
                      Keluar dari Akun?
                    </strong>
                    <span style={{ fontSize: '12px', fontWeight: 600, color: 'var(--neo-muted)' }}>
                      Sesi aktif akan ditutup dari perangkat ini.
                    </span>
                  </div>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                  <NeoButton variant="secondary" size="sm" onClick={() => setLogoutConfirmOpen(false)}>
                    Batal
                  </NeoButton>
                  <NeoButton
                    variant="danger"
                    size="sm"
                    onClick={() => {
                      setLogoutConfirmOpen(false);
                      go('C1');
                    }}
                  >
                    Ya, Keluar
                  </NeoButton>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export function App() {
  return (
    <AppProvider>
      <PrototypeShell />
    </AppProvider>
  );
}

export default App;
