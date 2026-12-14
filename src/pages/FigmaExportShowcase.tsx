import React from 'react';
import { ArrowLeft, Layers } from 'lucide-react';
import {
  AuthVerificationModal,
  NeoBadge,
  NeoButton,
  NeoSplitBadge,
  SakuBarengLogo,
} from '../components/neo';
import { AuthScreens } from '../screens/auth/AuthScreens';
import { AnakScreens, AnakScreensProps } from '../screens/anak/AnakScreens';
import { OrtuScreens, OrtuScreensProps } from '../screens/ortu/OrtuScreens';
import { ServiceScreens } from '../screens/services/ServiceScreens';
import { AppProvider } from '../state/AppContext';
import { PendingAuthChallenge, ScreenId, UserRole } from '../types/sakubareng';
import { FigmaUiKitSection } from './FigmaUiKitSection';

interface ExportFrameProps {
  idLabel: string;
  title: string;
  badgeColor?: 'lime' | 'mint' | 'violet' | 'yellow' | 'magenta' | 'white' | 'black' | 'grey' | 'orange';
  screen: ScreenId;
  qrisTab?: 'scan' | 'tampil';
  serviceRole?: UserRole;
  anakProps?: AnakScreensProps;
  ortuProps?: OrtuScreensProps;
  authOverlay?: {
    challenge: PendingAuthChallenge;
    mode: 'biometric' | 'pin';
    pinDots?: string;
  };
}

const ExportFrame: React.FC<ExportFrameProps> = ({
  idLabel,
  title,
  badgeColor = 'lime',
  screen,
  qrisTab = 'scan',
  serviceRole = 'anak',
  anakProps,
  ortuProps,
  authOverlay,
}) => {
  const statusBg = screen === 'C1' ? 'var(--neo-mint)' : 'var(--neo-canvas)';
  const noop = () => undefined;

  return (
    <div className="figma-export-frame-slot">
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
        <NeoBadge color={badgeColor}>{idLabel}</NeoBadge>
        <strong style={{ fontSize: '15px', fontWeight: 900, letterSpacing: '-0.02em' }}>
          {title}
        </strong>
      </div>

      <div className="neo-phone-shell">
        <div className="neo-statusbar" style={{ background: statusBg }}>
          <span>9:41</span>
          <span>5G • 100%</span>
        </div>

        <AppProvider
          initialScreen={screen}
          initialQrisTab={qrisTab}
          initialServiceActorRole={serviceRole}
        >
          {screen.startsWith('C') && <AuthScreens />}
          {screen.startsWith('A') && <AnakScreens {...anakProps} />}
          {screen.startsWith('B') && <OrtuScreens {...ortuProps} />}
          {screen.startsWith('S') && <ServiceScreens />}
        </AppProvider>

        {authOverlay && (
          <AuthVerificationModal
            pendingAuth={authOverlay.challenge}
            authMode={authOverlay.mode}
            setAuthMode={noop}
            bioScanning={false}
            pinInput={authOverlay.pinDots || ''}
            pinError={null}
            onTriggerBiometric={noop}
            onPinDigit={noop}
            onPinBackspace={noop}
            onResetPin={noop}
            onCancel={noop}
          />
        )}
      </div>
    </div>
  );
};

interface ScreenGroupProps {
  badge: string;
  badgeColor: 'mint' | 'violet' | 'lime' | 'yellow';
  title: string;
  subtitle: string;
  children: React.ReactNode;
}

const ScreenGroupSection: React.FC<ScreenGroupProps> = ({
  badge,
  badgeColor,
  title,
  subtitle,
  children,
}) => (
  <section style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '6px',
        paddingBottom: '14px',
        borderBottom: '2px dashed #000000',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
        <NeoBadge color={badgeColor}>{badge}</NeoBadge>
        <h3 style={{ margin: 0, fontSize: '21px', fontWeight: 900, letterSpacing: '-0.025em' }}>
          {title}
        </h3>
      </div>
      <p style={{ margin: 0, fontSize: '13.5px', fontWeight: 600, color: 'var(--neo-muted)' }}>
        {subtitle}
      </p>
    </div>

    <div className="figma-export-grid">{children}</div>
  </section>
);

export const FigmaExportShowcase: React.FC = () => {
  const bioChallenge: PendingAuthChallenge = {
    actorRole: 'anak',
    actorLabel: 'Raka',
    summaryTitle: 'Bayar QRIS • Kantin Kampus',
    amount: 18000,
    initialMode: 'biometric',
    expectedPin: '123456',
  };

  const pinChallenge: PendingAuthChallenge = {
    actorRole: 'ortu',
    actorLabel: 'Ibu Sari',
    summaryTitle: 'Setujui Permintaan Raka',
    amount: 150000,
    initialMode: 'pin',
    expectedPin: '123456',
  };

  return (
    <div className="figma-export-root">
      <div style={{ maxWidth: '2400px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '56px' }}>
        {/* Header Toolbar */}
        <header
          style={{
            background: '#FFFFFF',
            border: '2.5px solid #000000',
            borderRadius: '20px',
            padding: '20px 24px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '16px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flexWrap: 'wrap' }}>
            <SakuBarengLogo size={48} />
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
                <h1 style={{ margin: 0, fontSize: '24px', fontWeight: 900, letterSpacing: '-0.03em' }}>
                  SakuBareng — UI Kit & Figma Export Showcase
                </h1>
                <NeoSplitBadge left="UI KIT + 40" right="FRAME 390×844" color="lime" />
              </div>
              <div style={{ fontSize: '13px', fontWeight: 600, color: 'var(--neo-muted)', marginTop: '4px' }}>
                Bagian A (Design System & Reusable Components) + 160px pemisah + Bagian B (40 layar 390×844 gap 80px • tanpa animasi/skeleton)
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
            <a
              href="#bagian-a-uikit"
              style={{
                minHeight: '44px',
                padding: '0 14px',
                borderRadius: '9999px',
                border: '2px solid #000000',
                background: 'var(--neo-lime)',
                color: '#000000',
                fontSize: '13px',
                fontWeight: 800,
                display: 'inline-flex',
                alignItems: 'center',
                textDecoration: 'none',
              }}
            >
              Bagian A: UI Kit
            </a>
            <a
              href="#bagian-b-screens"
              style={{
                minHeight: '44px',
                padding: '0 14px',
                borderRadius: '9999px',
                border: '2px solid #000000',
                background: 'var(--neo-violet)',
                color: '#000000',
                fontSize: '13px',
                fontWeight: 800,
                display: 'inline-flex',
                alignItems: 'center',
                textDecoration: 'none',
              }}
            >
              Bagian B: 40 Layar
            </a>
            <NeoBadge color="mint">
              <Layers size={13} strokeWidth={2.75} />
              <span>Static DOM Mode</span>
            </NeoBadge>
            <NeoButton
              variant="secondary"
              size="sm"
              fullWidth={false}
              icon={<ArrowLeft size={15} strokeWidth={2.75} />}
              onClick={() => {
                window.location.href = '/';
              }}
            >
              Kembali ke Aplikasi
            </NeoButton>
          </div>
        </header>

        {/* Major Stack: Bagian A (UI Kit) + 160px gap + Bagian B (Full Screens) */}
        <div className="figma-export-major-stack">
          {/* BAGIAN A: Design System & UI Components */}
          <FigmaUiKitSection />

          {/* BAGIAN B: Full Application Screens (40 Frames 390x844, gap 80px) */}
          <div
            id="bagian-b-screens"
            aria-label="Bagian B: Full Application Screens"
            style={{ display: 'flex', flexDirection: 'column', gap: '56px' }}
          >
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '8px',
                paddingBottom: '18px',
                borderBottom: '3px solid #000000',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
                <NeoBadge color="violet">BAGIAN B • FULL APPLICATION SCREENS • 40 FRAME</NeoBadge>
                <h2 style={{ margin: 0, fontSize: '28px', fontWeight: 900, letterSpacing: '-0.03em' }}>
                  Seluruh Layar Aplikasi SakuBareng (390×844px)
                </h2>
              </div>
              <p style={{ margin: 0, fontSize: '14px', fontWeight: 600, color: 'var(--neo-muted)' }}>
                Setiap layar dirender dalam frame mobile standar 390px × 844px dengan jarak antar-frame 80px dan judul jelas di atas tiap frame.
              </p>
            </div>

            {/* B.1 Umum & Keamanan (8 Frame) */}
            <ScreenGroupSection
              badge="B.1 • 8 FRAME"
              badgeColor="mint"
              title="Umum, Onboarding & Verifikasi Keamanan"
              subtitle="Splash, login, pilih peran Orang Tua / Anak, buat keluarga dengan kode dinamis, gabung keluarga, biometrik, dan keypad PIN 6 digit."
            >
              <ExportFrame idLabel="C1" title="Splash / Onboarding" badgeColor="mint" screen="C1" />
              <ExportFrame idLabel="C2" title="Masuk (Login)" badgeColor="mint" screen="C2" />
              <ExportFrame idLabel="C3" title="Pilih Peran (Ortu / Anak)" badgeColor="mint" screen="C3" />
              <ExportFrame idLabel="C4" title="Buat Keluarga (Ortu)" badgeColor="mint" screen="C4" />
              <ExportFrame idLabel="C5" title="Kode Keluarga Dinamis" badgeColor="mint" screen="C5" />
              <ExportFrame idLabel="C7" title="Gabung Keluarga (Anak)" badgeColor="mint" screen="C7" />
              <ExportFrame
                idLabel="AUTH-BIO"
                title="Verifikasi Biometrik"
                badgeColor="mint"
                screen="A5"
                authOverlay={{ challenge: bioChallenge, mode: 'biometric' }}
              />
              <ExportFrame
                idLabel="AUTH-PIN"
                title="Input PIN 6 Digit"
                badgeColor="violet"
                screen="A5"
                authOverlay={{ challenge: pinChallenge, mode: 'pin', pinDots: '123' }}
              />
            </ScreenGroupSection>

            {/* B.2 Mode Orang Tua (12 Frame) */}
            <ScreenGroupSection
              badge="B.2 • 12 FRAME"
              badgeColor="violet"
              title="Mode Orang Tua (Wali Utama)"
              subtitle="Beranda Ortu dengan switcher anak flat simetris, kirim uang saku, top-up & verifikasi pembayaran, metode bayar, persetujuan, limit, statistik, aktivitas, dan profil."
            >
              <ExportFrame idLabel="B1" title="Beranda Ortu & Switcher Anak" badgeColor="violet" screen="B1" />
              <ExportFrame idLabel="B2" title="Kirim Uang Saku / Transfer" badgeColor="violet" screen="B2" />
              <ExportFrame idLabel="B10" title="Top-Up Saldo (Pilih Metode)" badgeColor="violet" screen="B10" />
              <ExportFrame
                idLabel="B10-V"
                title="Verifikasi Pembayaran Top-Up"
                badgeColor="yellow"
                screen="B10"
                ortuProps={{ initialTopUpStage: 'verify' }}
              />
              <ExportFrame idLabel="B11" title="Metode Pembayaran (BrandLogo)" badgeColor="violet" screen="B11" />
              <ExportFrame idLabel="B6" title="Persetujuan Permintaan Dana" badgeColor="yellow" screen="B6" />
              <ExportFrame idLabel="B9" title="Pengaturan Limit Anak" badgeColor="violet" screen="B9" />
              <ExportFrame idLabel="B12" title="Statistik Pengeluaran Anak" badgeColor="violet" screen="B12" />
              <ExportFrame idLabel="B3" title="Aktivitas & Filter Dropdown" badgeColor="violet" screen="B3" />
              <ExportFrame idLabel="B5" title="Profil & Keamanan Ortu" badgeColor="violet" screen="B5" />
              <ExportFrame
                idLabel="B5-E"
                title="Edit Profil Ortu"
                badgeColor="violet"
                screen="B5"
                ortuProps={{ initialProfileView: 'edit' }}
              />
              <ExportFrame
                idLabel="B5-P"
                title="Ubah PIN Transaksi Ortu"
                badgeColor="yellow"
                screen="B5"
                ortuProps={{ initialProfileView: 'pin' }}
              />
            </ScreenGroupSection>

            {/* B.3 Mode Anak & Layanan Transaksi (20 Frame) */}
            <ScreenGroupSection
              badge="B.3 • 20 FRAME"
              badgeColor="lime"
              title="Mode Anak / Mahasiswa & Layanan Transaksi"
              subtitle="Beranda anak, QRIS Scan & QRIS Tampil, Virtual Account, 5 layanan transaksi baru, transfer keluarga & bank, tabungan dengan date picker, statistik, riwayat dropdown, dan profil."
            >
              <ExportFrame idLabel="A1" title="Beranda Anak" badgeColor="lime" screen="A1" />
              <ExportFrame idLabel="A5-SCAN" title="Bayar QRIS (Scan Kamera)" badgeColor="mint" screen="A5" qrisTab="scan" />
              <ExportFrame idLabel="A5-TAMPIL" title="QRIS Tampil (Scan Kasir)" badgeColor="mint" screen="A5" qrisTab="tampil" />
              <ExportFrame idLabel="A15" title="Bayar Virtual Account" badgeColor="violet" screen="A15" />
              <ExportFrame idLabel="S1" title="Bayar Tagihan (PLN/PDAM/Wi-Fi)" badgeColor="yellow" screen="S1" serviceRole="anak" />
              <ExportFrame idLabel="S2" title="Beli Pulsa & Paket Data" badgeColor="mint" screen="S2" serviceRole="anak" />
              <ExportFrame idLabel="S3" title="Split Bill (Patungan)" badgeColor="violet" screen="S3" serviceRole="anak" />
              <ExportFrame idLabel="S4" title="Kirim Gift / Hadiah" badgeColor="magenta" screen="S4" serviceRole="anak" />
              <ExportFrame idLabel="S5" title="Transfer E-Wallet" badgeColor="lime" screen="S5" serviceRole="anak" />
              <ExportFrame
                idLabel="A7-KEL"
                title="Transfer Sesama Keluarga"
                badgeColor="magenta"
                screen="A7"
                anakProps={{ initialTfMode: 'keluarga' }}
              />
              <ExportFrame
                idLabel="A7-BANK"
                title="Transfer Rekening Bank"
                badgeColor="magenta"
                screen="A7"
                anakProps={{ initialTfMode: 'bank' }}
              />
              <ExportFrame idLabel="A9" title="Tabungan Tujuan" badgeColor="lime" screen="A9" />
              <ExportFrame idLabel="A10" title="Setor Tabungan" badgeColor="lime" screen="A10" />
              <ExportFrame idLabel="A11" title="Tujuan Baru (Date Picker)" badgeColor="lime" screen="A11" />
              <ExportFrame idLabel="A12" title="Minta Uang Tambahan" badgeColor="yellow" screen="A12" />
              <ExportFrame idLabel="A14" title="Statistik Pengeluaran Anak" badgeColor="lime" screen="A14" />
              <ExportFrame idLabel="A2" title="Riwayat & Filter Dropdown" badgeColor="lime" screen="A2" />
              <ExportFrame idLabel="A4" title="Profil & Keamanan Anak" badgeColor="lime" screen="A4" />
              <ExportFrame
                idLabel="A4-E"
                title="Edit Profil Anak"
                badgeColor="lime"
                screen="A4"
                anakProps={{ initialProfileView: 'edit' }}
              />
              <ExportFrame
                idLabel="A4-P"
                title="Ubah PIN Transaksi Anak"
                badgeColor="yellow"
                screen="A4"
                anakProps={{ initialProfileView: 'pin' }}
              />
            </ScreenGroupSection>
          </div>
        </div>
      </div>
    </div>
  );
};
