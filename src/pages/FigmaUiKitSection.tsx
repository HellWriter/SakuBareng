import React from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  Calendar,
  CheckCircle2,
  ChevronRight,
  Fingerprint,
  PieChart,
  PlusCircle,
  QrCode,
  Send,
  Wallet,
  XCircle,
} from 'lucide-react';
import {
  BrandLogo,
  NeoBadge,
  NeoBottomNav,
  NeoButton,
  NeoCard,
  NeoChildSwitcher,
  NeoCurrencyInput,
  NeoInput,
  NeoProgressBar,
  NeoQuickChips,
  NeoSelect,
  NeoSplitBadge,
  NeoStarburst,
  NeoStepper,
  NeoToggle,
  SakuBarengLogo,
} from '../components/neo';
import { AppProvider } from '../state/AppContext';
import { INITIAL_CHILDREN } from '../state/mockData';

const noop = () => undefined;

const COLOR_TOKENS: Array<{
  token: string;
  hex: string;
  role: string;
  darkText?: boolean;
}> = [
  { token: '--neo-ink', hex: '#000000', role: 'Border, Teks Utama, Tombol Primary', darkText: false },
  { token: '--neo-canvas', hex: '#FFFDF5', role: 'Latar Kanvas Aplikasi', darkText: true },
  { token: '--neo-surface', hex: '#FFFFFF', role: 'Permukaan Kartu & Input', darkText: true },
  { token: '--neo-grey', hex: '#EFEFEF', role: 'Area Sekunder & Track', darkText: true },
  { token: '--neo-lime', hex: '#BEFF6C', role: 'Saldo Anak, Status Disetujui, CTA Lime', darkText: true },
  { token: '--neo-mint', hex: '#49DBC8', role: 'QRIS, Info, Tabungan & Aksentuasi', darkText: true },
  { token: '--neo-yellow', hex: '#FFF172', role: 'Pending, Peringatan & Tagihan', darkText: true },
  { token: '--neo-violet', hex: '#AF96FB', role: 'Mode Orang Tua, Saldo Utama & Tabungan', darkText: true },
  { token: '--neo-magenta', hex: '#FD9FDD', role: 'Transfer Keluarga & Gift / Hadiah', darkText: true },
  { token: '--neo-orange', hex: '#FC7339', role: 'Bahaya, Ditolak & Badge Notifikasi', darkText: true },
  { token: '--neo-muted', hex: '#4B5563', role: 'Teks Sekunder & Keterangan', darkText: false },
];

const TYPOGRAPHY_SPECS: Array<{
  name: string;
  spec: string;
  sample: string;
  style: React.CSSProperties;
}> = [
  {
    name: 'Nominal Saldo Hero',
    spec: '30px • 900 Black • tabular-nums • -0.03em',
    sample: 'Rp 1.250.000',
    style: { fontSize: '30px', fontWeight: 900, letterSpacing: '-0.03em', lineHeight: 1.1 },
  },
  {
    name: 'Heading Display',
    spec: '24px • 900 Black • -0.03em',
    sample: 'SakuBareng Keluarga',
    style: { fontSize: '24px', fontWeight: 900, letterSpacing: '-0.03em', lineHeight: 1.15 },
  },
  {
    name: 'Screen Title (Header)',
    spec: '18px • 900 Black • -0.025em',
    sample: 'Statistik Pengeluaran',
    style: { fontSize: '18px', fontWeight: 900, letterSpacing: '-0.025em', lineHeight: 1.2 },
  },
  {
    name: 'Section / Card Title',
    spec: '15px • 800 ExtraBold • -0.015em',
    sample: 'Tabungan Laptop Kuliah',
    style: { fontSize: '15px', fontWeight: 800, letterSpacing: '-0.015em', lineHeight: 1.25 },
  },
  {
    name: 'Nominal Transaksi',
    spec: '14px • 900 Black • tabular-nums',
    sample: '-Rp 28.000',
    style: { fontSize: '14px', fontWeight: 900, letterSpacing: '-0.01em', lineHeight: 1.25 },
  },
  {
    name: 'Body Text',
    spec: '13.5px • 600 SemiBold • line-height 1.45',
    sample: 'Pantau uang saku dan limit harian keluarga secara transparan.',
    style: { fontSize: '13.5px', fontWeight: 600, lineHeight: 1.45 },
  },
  {
    name: 'Label & Badge',
    spec: '11–12px • 800 ExtraBold',
    sample: 'DISETUJUI • QRIS STATIS',
    style: { fontSize: '12px', fontWeight: 800, letterSpacing: '0.02em', lineHeight: 1.2 },
  },
];

const CORE_22_BRANDS: string[] = [
  'Bank BCA',
  'Bank Mandiri',
  'BRI',
  'Bank BNI',
  'Bank BSI',
  'Bank CIMB',
  'SeaBank',
  'Visa',
  'GoPay',
  'OVO',
  'DANA',
  'ShopeePay',
  'QRIS',
  'Shopee',
  'Traveloka',
  'Tokopedia',
  'Top-Up Game',
  'Alfamart',
  'Indomaret',
  'Tagihan Kampus',
  'Gramedia',
  'Kopi Kenangan',
];

const SERVICE_8_ICONS: string[] = [
  'Listrik PLN',
  'Air PDAM',
  'Internet / Wi-Fi',
  'Telkomsel',
  'Indosat',
  'XL',
  'Tri',
  'Smartfren',
];

interface KitBoardHeaderProps {
  badge: string;
  badgeColor: 'mint' | 'lime' | 'violet' | 'yellow' | 'magenta';
  title: string;
  subtitle: string;
}

const KitBoardHeader: React.FC<KitBoardHeaderProps> = ({
  badge,
  badgeColor,
  title,
  subtitle,
}) => (
  <div
    style={{
      display: 'flex',
      flexDirection: 'column',
      gap: '4px',
      paddingBottom: '14px',
      borderBottom: '2px dashed #000000',
    }}
  >
    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
      <NeoBadge color={badgeColor}>{badge}</NeoBadge>
      <h3 style={{ margin: 0, fontSize: '20px', fontWeight: 900, letterSpacing: '-0.025em' }}>
        {title}
      </h3>
    </div>
    <p style={{ margin: 0, fontSize: '13px', fontWeight: 600, color: 'var(--neo-muted)' }}>
      {subtitle}
    </p>
  </div>
);

const BrandComparisonCard: React.FC<{ brand: string }> = ({ brand }) => (
  <div
    style={{
      display: 'flex',
      flexDirection: 'column',
      gap: '10px',
      padding: '12px',
      borderRadius: '14px',
      border: '2px solid #000000',
      background: '#FFFFFF',
    }}
  >
    <strong className="truncate" style={{ fontSize: '12.5px', fontWeight: 800 }}>
      {brand}
    </strong>
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '10px' }}>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' }}>
        <BrandLogo name={brand} size="md" />
        <span style={{ fontSize: '11px', fontWeight: 700, color: 'var(--neo-muted)' }}>Logo</span>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' }}>
        <BrandLogo name={brand} size="md" forceFallback />
        <span style={{ fontSize: '11px', fontWeight: 700, color: 'var(--neo-muted)' }}>Fallback</span>
      </div>
    </div>
  </div>
);

export const FigmaUiKitSection: React.FC = () => {
  return (
    <section
      id="bagian-a-uikit"
      aria-label="Bagian A: Design System & UI Kit"
      style={{ display: 'flex', flexDirection: 'column', gap: '36px' }}
    >
      {/* Major Section A Header */}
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
          <NeoBadge color="lime">BAGIAN A • DESIGN SYSTEM & UI KIT</NeoBadge>
          <h2 style={{ margin: 0, fontSize: '28px', fontWeight: 900, letterSpacing: '-0.03em' }}>
            Fondasi Gaya, Komponen Reusable & Aset Brand
          </h2>
        </div>
        <p style={{ margin: 0, fontSize: '14px', fontWeight: 600, color: 'var(--neo-muted)' }}>
          Koleksi lengkap token warna Neubrutalism flat, skala tipografi Work Sans, tombol & kontrol interaktif, kartu UI, dan 22 + 8 aset BrandLogo beserta fallback inisialnya untuk dijadikan Master Components di Figma.
        </p>
      </div>

      {/* A.1 Color Palette & Typography */}
      <div className="figma-export-uikit-board">
        <KitBoardHeader
          badge="A.1 TOKEN DASAR"
          badgeColor="mint"
          title="Color Palette, Borders & Typography"
          subtitle="11 token warna semantik Cashie Neubrutalist flat (zero drop shadow), standar border/radius, dan hierarki tipografi Work Sans."
        />

        <div className="figma-export-uikit-grid">
          {/* Color Swatches */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px' }}>
              <strong style={{ fontSize: '15px', fontWeight: 900 }}>Color Palette (11 Tokens)</strong>
              <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                <NeoBadge color="white">Hero: 2.5px #000</NeoBadge>
                <NeoBadge color="white">Card/Ctl: 2px #000</NeoBadge>
                <NeoBadge color="lime">Radius: 16 / 12 / pill</NeoBadge>
              </div>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(170px, 1fr))',
                gap: '12px',
              }}
            >
              {COLOR_TOKENS.map((item) => (
                <div
                  key={item.token}
                  style={{
                    background: '#FFFFFF',
                    border: '2px solid #000000',
                    borderRadius: '14px',
                    overflow: 'hidden',
                  }}
                >
                  <div
                    style={{
                      height: '52px',
                      background: item.hex,
                      borderBottom: '2px solid #000000',
                      padding: '8px 10px',
                      display: 'flex',
                      alignItems: 'flex-end',
                      justifyContent: 'space-between',
                      color: item.darkText ? '#000000' : '#FFFFFF',
                    }}
                  >
                    <span className="tabular-nums" style={{ fontSize: '12px', fontWeight: 900 }}>
                      {item.hex}
                    </span>
                  </div>
                  <div style={{ padding: '10px', display: 'flex', flexDirection: 'column', gap: '3px' }}>
                    <strong style={{ fontSize: '12px', fontWeight: 900 }}>{item.token}</strong>
                    <span style={{ fontSize: '11px', fontWeight: 600, color: 'var(--neo-muted)', lineHeight: 1.3 }}>
                      {item.role}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Typography Scale */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <strong style={{ fontSize: '15px', fontWeight: 900 }}>
              Typography Hierarchy (Work Sans)
            </strong>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {TYPOGRAPHY_SPECS.map((t) => (
                <div
                  key={t.name}
                  style={{
                    background: '#FFFFFF',
                    border: '2px solid #000000',
                    borderRadius: '14px',
                    padding: '12px 14px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '4px',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                    <NeoBadge color="grey">{t.name}</NeoBadge>
                    <span style={{ fontSize: '11px', fontWeight: 700, color: 'var(--neo-muted)' }}>
                      {t.spec}
                    </span>
                  </div>
                  <div className="tabular-nums" style={t.style}>
                    {t.sample}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* A.2 Buttons & Controls */}
      <div className="figma-export-uikit-board">
        <KitBoardHeader
          badge="A.2 KONTROL & INPUT"
          badgeColor="violet"
          title="Buttons, Inputs, Filter Dropdown, Date Picker, Biometric Toggle & Child Switcher"
          subtitle="Seluruh varian tombol (touch target ≥ 44px), kolom input, kontrol waktu, toggle biometrik, switcher anak flat simetris, dan bottom navigation bar."
        />

        <div className="figma-export-uikit-grid">
          {/* Column 1: Buttons & Badges */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div style={{ background: '#FFFFFF', border: '2px solid #000000', borderRadius: '16px', padding: '16px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <strong style={{ fontSize: '14px', fontWeight: 900 }}>NeoButton Variants (48px & 44px)</strong>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '10px' }}>
                <NeoButton variant="primary" onClick={noop}>Primary</NeoButton>
                <NeoButton variant="secondary" onClick={noop}>Secondary</NeoButton>
                <NeoButton variant="lime" onClick={noop}>Lime CTA</NeoButton>
                <NeoButton variant="mint" onClick={noop}>Mint CTA</NeoButton>
                <NeoButton variant="yellow" onClick={noop}>Yellow CTA</NeoButton>
                <NeoButton variant="danger" onClick={noop}>Danger</NeoButton>
                <NeoButton variant="ghost" onClick={noop}>Ghost</NeoButton>
                <NeoButton variant="primary" disabled onClick={noop}>Disabled</NeoButton>
              </div>

              <div style={{ borderTop: '1.5px dashed #000000', paddingTop: '12px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <strong style={{ fontSize: '13px', fontWeight: 800 }}>Size Small (44px) & Icon Buttons</strong>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
                  <NeoButton variant="lime" size="sm" fullWidth={false} onClick={noop}>
                    Tombol Small
                  </NeoButton>
                  <button
                    type="button"
                    aria-label="Kembali contoh"
                    onClick={noop}
                    style={{
                      width: '44px',
                      height: '44px',
                      borderRadius: '12px',
                      border: '2px solid #000000',
                      background: '#FFFFFF',
                      display: 'grid',
                      placeItems: 'center',
                    }}
                  >
                    <ArrowLeft size={20} strokeWidth={2.75} />
                  </button>
                  {[
                    { label: 'QRIS', bg: 'var(--neo-mint)', icon: <QrCode size={20} strokeWidth={2.5} /> },
                    { label: 'Transfer', bg: 'var(--neo-magenta)', icon: <Send size={20} strokeWidth={2.5} /> },
                    { label: 'Minta', bg: 'var(--neo-yellow)', icon: <PlusCircle size={20} strokeWidth={2.5} /> },
                    { label: 'Statistik', bg: 'var(--neo-violet)', icon: <PieChart size={20} strokeWidth={2.5} /> },
                  ].map((act) => (
                    <div key={act.label} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' }}>
                      <span
                        style={{
                          width: '48px',
                          height: '48px',
                          borderRadius: '50%',
                          border: '2px solid #000000',
                          background: act.bg,
                          display: 'grid',
                          placeItems: 'center',
                        }}
                      >
                        {act.icon}
                      </span>
                      <span style={{ fontSize: '11px', fontWeight: 800 }}>{act.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Badges, Chips, Stepper */}
            <div style={{ background: '#FFFFFF', border: '2px solid #000000', borderRadius: '16px', padding: '16px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <strong style={{ fontSize: '14px', fontWeight: 900 }}>NeoBadge, SplitBadge, Chips & Stepper</strong>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                <NeoBadge color="lime">Disetujui</NeoBadge>
                <NeoBadge color="mint">QRIS</NeoBadge>
                <NeoBadge color="yellow">Menunggu</NeoBadge>
                <NeoBadge color="violet">Orang Tua</NeoBadge>
                <NeoBadge color="magenta">Transfer</NeoBadge>
                <NeoBadge color="orange">Ditolak</NeoBadge>
                <NeoBadge color="black">Utama</NeoBadge>
                <NeoSplitBadge left="40" right="LAYAR" color="lime" />
              </div>
              <NeoQuickChips
                ariaLabel="Contoh chip nominal"
                options={[
                  { label: 'Rp 50rb', value: 50000 },
                  { label: 'Rp 100rb', value: 100000 },
                  { label: 'Rp 250rb', value: 250000 },
                ]}
                selected={100000}
                onSelect={noop}
              />
              <div>
                <NeoStepper value={150000} step={25000} min={50000} max={500000} onChange={noop} label="Batas Harian" />
              </div>
            </div>
          </div>

          {/* Column 2: Form Inputs, Dropdown Filter, Date Picker */}
          <div style={{ background: '#FFFFFF', border: '2px solid #000000', borderRadius: '16px', padding: '16px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <strong style={{ fontSize: '14px', fontWeight: 900 }}>Form Inputs, Dropdown Filter & Date Picker</strong>
            <NeoInput
              label="Input Teks Standar"
              value="Raka Pratama"
              readOnly
              rightHint="Aktif"
            />
            <NeoInput
              label="Input Kosong (Placeholder)"
              value=""
              readOnly
              placeholder="Contoh: SARI-2026"
            />
            <NeoCurrencyInput
              label="Nominal Rupiah"
              value={250000}
              onChange={noop}
              rightTag="Saldo Rp 1,25jt"
              accentBg="var(--neo-lime)"
            />
            <NeoSelect
              label="Dropdown List Filter (Riwayat)"
              value="semua"
              onChange={noop}
              options={[
                { label: 'Semua Transaksi', value: 'semua' },
                { label: 'Pemasukan Saja', value: 'masuk' },
                { label: 'Pengeluaran Saja', value: 'keluar' },
                { label: 'QRIS & Merchant', value: 'qris' },
              ]}
            />
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label
                htmlFor="uikit-datepicker-sample"
                style={{ fontSize: '12px', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '6px' }}
              >
                <Calendar size={14} strokeWidth={2.5} />
                <span>Target Waktu (Date Picker)</span>
              </label>
              <input
                id="uikit-datepicker-sample"
                type="date"
                value="2027-08-15"
                readOnly
                style={{
                  height: '48px',
                  width: '100%',
                  padding: '0 12px',
                  borderRadius: 'var(--r-input)',
                  border: 'var(--border-card)',
                  background: 'var(--neo-surface)',
                  fontSize: '14px',
                  fontWeight: 700,
                }}
              />
            </div>
          </div>

          {/* Column 3: Biometric Toggle, Flat Switcher & Bottom Navs */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {/* Biometric & Control Toggles */}
            <div style={{ background: '#FFFFFF', border: '2px solid #000000', borderRadius: '16px', padding: '16px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <strong style={{ fontSize: '14px', fontWeight: 900 }}>NeoToggle & Verifikasi Biometrik</strong>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px', padding: '10px 12px', borderRadius: '12px', border: '2px solid #000000', background: 'var(--neo-canvas)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', minWidth: 0 }}>
                  <Fingerprint size={20} strokeWidth={2.5} />
                  <div style={{ minWidth: 0 }}>
                    <strong style={{ fontSize: '13px', fontWeight: 800, display: 'block' }}>Verifikasi Biometrik (ON)</strong>
                    <span style={{ fontSize: '11px', fontWeight: 600, color: 'var(--neo-muted)' }}>Sidik Jari / Face ID aktif</span>
                  </div>
                </div>
                <NeoToggle checked={true} onChange={noop} ariaLabel="Contoh toggle biometrik aktif" />
              </div>

              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px', padding: '10px 12px', borderRadius: '12px', border: '2px solid #000000', background: 'var(--neo-canvas)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', minWidth: 0 }}>
                  <Fingerprint size={20} strokeWidth={2.5} />
                  <div style={{ minWidth: 0 }}>
                    <strong style={{ fontSize: '13px', fontWeight: 800, display: 'block' }}>Verifikasi Biometrik (OFF)</strong>
                    <span style={{ fontSize: '11px', fontWeight: 600, color: 'var(--neo-muted)' }}>Gunakan PIN 6 digit standar</span>
                  </div>
                </div>
                <NeoToggle checked={false} onChange={noop} ariaLabel="Contoh toggle biometrik nonaktif" />
              </div>
            </div>

            {/* Child Switcher (Flat Symmetric) */}
            <div style={{ background: '#FFFFFF', border: '2px solid #000000', borderRadius: '16px', padding: '16px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <strong style={{ fontSize: '14px', fontWeight: 900 }}>Switcher Akun Anak (Flat Simetris)</strong>
              <NeoChildSwitcher
                childrenMap={INITIAL_CHILDREN}
                selectedChildId="raka"
                onSelect={noop}
              />
              <NeoChildSwitcher
                childrenMap={INITIAL_CHILDREN}
                selectedChildId="nayla"
                onSelect={noop}
              />
            </div>

            {/* Bottom Navigation Previews */}
            <div style={{ background: '#FFFFFF', border: '2px solid #000000', borderRadius: '16px', padding: '16px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <strong style={{ fontSize: '14px', fontWeight: 900 }}>Bottom Navigation Bar (Anak & Ortu)</strong>
              <div style={{ border: '2px solid #000000', borderRadius: '16px', overflow: 'hidden' }}>
                <AppProvider initialScreen="A1">
                  <NeoBottomNav role="anak" current="A1" />
                </AppProvider>
              </div>
              <div style={{ border: '2px solid #000000', borderRadius: '16px', overflow: 'hidden' }}>
                <AppProvider initialScreen="B1">
                  <NeoBottomNav role="ortu" current="B1" />
                </AppProvider>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* A.3 Cards & Containers */}
      <div className="figma-export-uikit-board">
        <KitBoardHeader
          badge="A.3 KARTU & KONTAINER"
          badgeColor="magenta"
          title="Cards, Bottom Sheet Modal & Toast Notifications"
          subtitle="Kartu Saldo Hero (Anak & Ortu), Kartu Tabungan Tujuan, Kartu Riwayat Transaksi dengan BrandLogo, Modal konfirmasi, serta Toast Notifikasi."
        />

        <div className="figma-export-uikit-grid">
          {/* Hero Balance Cards & Savings Card */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <strong style={{ fontSize: '14px', fontWeight: 900 }}>Kartu Saldo Hero (Anak & Ortu)</strong>
            <NeoCard variant="lime" hero padding="16px">
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
                  <span style={{ fontSize: '11.5px', fontWeight: 800, letterSpacing: '0.04em' }}>
                    SALDO UANG SAKU KAMU
                  </span>
                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '4px',
                      padding: '4px 10px',
                      borderRadius: '9999px',
                      border: '2px solid #000000',
                      background: '#FFFFFF',
                      fontSize: '11.5px',
                      fontWeight: 800,
                    }}
                  >
                    <span>Metode Bayar</span>
                    <ChevronRight size={13} strokeWidth={2.75} />
                  </span>
                </div>
                <strong className="tabular-nums" style={{ fontSize: '28px', fontWeight: 900, letterSpacing: '-0.03em' }}>
                  Rp 1.250.000
                </strong>
                <span style={{ fontSize: '12px', fontWeight: 700 }}>
                  Batas harian tersisa Rp 62.000 dari Rp 100.000
                </span>
              </div>
            </NeoCard>

            <NeoCard variant="violet" hero padding="16px">
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
                  <span style={{ fontSize: '11.5px', fontWeight: 800, letterSpacing: '0.04em' }}>
                    SALDO UTAMA ORANG TUA
                  </span>
                  <NeoBadge color="white">
                    <Wallet size={12} strokeWidth={2.5} />
                    <span>+ Top-Up</span>
                  </NeoBadge>
                </div>
                <strong className="tabular-nums" style={{ fontSize: '28px', fontWeight: 900, letterSpacing: '-0.03em' }}>
                  Rp 5.500.000
                </strong>
                <span style={{ fontSize: '12px', fontWeight: 700 }}>
                  Sumber dana keluarga Ibu Sari • Kode SARI-2026
                </span>
              </div>
            </NeoCard>

            <strong style={{ fontSize: '14px', fontWeight: 900, marginTop: '4px' }}>Kartu Tabungan Tujuan</strong>
            <NeoCard variant="surface" padding="14px" style={{ gap: '10px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
                <div>
                  <strong style={{ fontSize: '15px', fontWeight: 900, display: 'block' }}>Laptop Kuliah</strong>
                  <span style={{ fontSize: '12px', fontWeight: 600, color: 'var(--neo-muted)' }}>
                    Target 15 Agu 2027
                  </span>
                </div>
                <NeoBadge color="mint">65%</NeoBadge>
              </div>
              <NeoProgressBar value={65} label="Progres tabungan Laptop Kuliah" fillColor="var(--neo-mint)" />
              <div className="tabular-nums" style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', fontWeight: 800 }}>
                <span>Terkumpul Rp 4.550.000</span>
                <span style={{ color: 'var(--neo-muted)' }}>Target Rp 7.000.000</span>
              </div>
            </NeoCard>
          </div>

          {/* Transaction Cards & Toasts */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <strong style={{ fontSize: '14px', fontWeight: 900 }}>Kartu Transaksi (Merchant & Bank)</strong>
            <NeoCard variant="surface" padding="14px" style={{ gap: '12px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <BrandLogo name="Kopi Kenangan" size="md" />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <strong className="truncate" style={{ fontSize: '14px', fontWeight: 800, display: 'block' }}>
                    Kopi Kenangan Kampus
                  </strong>
                  <span style={{ fontSize: '11.5px', fontWeight: 600, color: 'var(--neo-muted)' }}>
                    Hari ini, 10.15 • QRIS Statis
                  </span>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <strong className="tabular-nums" style={{ fontSize: '14px', fontWeight: 900, display: 'block' }}>
                    -Rp 28.000
                  </strong>
                  <NeoBadge color="lime">Selesai</NeoBadge>
                </div>
              </div>

              <hr className="neo-divider" />

              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <BrandLogo name="Bank BCA" size="md" />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <strong className="truncate" style={{ fontSize: '14px', fontWeight: 800, display: 'block' }}>
                    Top-Up Saldo BCA VA
                  </strong>
                  <span style={{ fontSize: '11.5px', fontWeight: 600, color: 'var(--neo-muted)' }}>
                    Kemarin, 14.20 • Transfer Bank
                  </span>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <strong className="tabular-nums" style={{ fontSize: '14px', fontWeight: 900, display: 'block' }}>
                    +Rp 500.000
                  </strong>
                  <NeoBadge color="mint">Masuk</NeoBadge>
                </div>
              </div>
            </NeoCard>

            <strong style={{ fontSize: '14px', fontWeight: 900 }}>Toast & Notifikasi (3 Status)</strong>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <div className="neo-toast" style={{ background: 'var(--neo-lime)' }}>
                <CheckCircle2 size={18} strokeWidth={2.75} />
                <span>Pembayaran QRIS sebesar Rp 28.000 berhasil!</span>
              </div>
              <div className="neo-toast" style={{ background: 'var(--neo-yellow)' }}>
                <AlertTriangle size={18} strokeWidth={2.75} />
                <span>Menunggu verifikasi pembayaran Virtual Account.</span>
              </div>
              <div className="neo-toast" style={{ background: 'var(--neo-orange)' }}>
                <XCircle size={18} strokeWidth={2.75} />
                <span>Transaksi melebihi batas harian yang ditetapkan Orang Tua.</span>
              </div>
            </div>
          </div>

          {/* Modal / Bottom Sheet Specimen */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <strong style={{ fontSize: '14px', fontWeight: 900 }}>Modal / Confirmation Sheet</strong>
            <div
              style={{
                background: 'rgba(0, 0, 0, 0.14)',
                border: '2px solid #000000',
                borderRadius: '20px',
                padding: '20px',
              }}
            >
              <div className="neo-modal-card" style={{ maxHeight: 'none' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '10px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <span
                      style={{
                        width: '40px',
                        height: '40px',
                        borderRadius: '12px',
                        border: '2px solid #000000',
                        background: 'var(--neo-mint)',
                        display: 'grid',
                        placeItems: 'center',
                      }}
                    >
                      <Fingerprint size={20} strokeWidth={2.75} />
                    </span>
                    <div>
                      <strong style={{ fontSize: '15px', fontWeight: 900, display: 'block' }}>
                        Konfirmasi Transaksi
                      </strong>
                      <span style={{ fontSize: '12px', fontWeight: 600, color: 'var(--neo-muted)' }}>
                        Bayar QRIS • Kantin Kampus
                      </span>
                    </div>
                  </div>
                </div>

                <div
                  style={{
                    background: 'var(--neo-yellow)',
                    border: '2px solid #000000',
                    borderRadius: '12px',
                    padding: '10px 12px',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                  }}
                >
                  <span style={{ fontSize: '12px', fontWeight: 800 }}>Total Pembayaran</span>
                  <strong className="tabular-nums" style={{ fontSize: '16px', fontWeight: 900 }}>
                    Rp 18.000
                  </strong>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                  <NeoButton variant="secondary" size="sm" onClick={noop}>Batal</NeoButton>
                  <NeoButton variant="lime" size="sm" onClick={noop}>Setujui</NeoButton>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* A.4 Brand & Logo Assets */}
      <div className="figma-export-uikit-board">
        <KitBoardHeader
          badge="A.4 IDENTITAS & LOGO"
          badgeColor="yellow"
          title="SakuBareng Brand Logo, NeoStarburst & 22 BrandLogo + Fallback Inisial"
          subtitle="Logo utama SakuBareng, lencana sukses NeoStarburst, serta 22 logo perusahaan/lembaga utama + 8 ikon tagihan/operator bersanding dengan versi fallback inisialnya dalam ukuran seragam."
        />

        {/* SakuBareng Logo & Starburst */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '16px',
            paddingBottom: '16px',
            borderBottom: '2px dashed #000000',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '16px',
              padding: '14px 16px',
              borderRadius: '16px',
              border: '2px solid #000000',
              background: '#FFFFFF',
            }}
          >
            <div style={{ flex: 'none' }}>
              <SakuBarengLogo size={72} />
            </div>
            <div>
              <strong style={{ fontSize: '14px', fontWeight: 900, display: 'block' }}>
                SakuBarengLogo (72px & 144px)
              </strong>
              <span style={{ fontSize: '12px', fontWeight: 600, color: 'var(--neo-muted)' }}>
                Logo aplikasi transparan • src/assets/sakubareng-logo.png
              </span>
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '16px',
              padding: '14px 16px',
              borderRadius: '16px',
              border: '2px solid #000000',
              background: '#FFFFFF',
            }}
          >
            <div style={{ flex: 'none' }}>
              <NeoStarburst size={72} />
            </div>
            <div>
              <strong style={{ fontSize: '14px', fontWeight: 900, display: 'block' }}>
                NeoStarburst (Success Badge)
              </strong>
              <span style={{ fontSize: '12px', fontWeight: 600, color: 'var(--neo-muted)' }}>
                Vektor lencana transaksi & persetujuan berhasil • NeoStarburst.tsx
              </span>
            </div>
          </div>
        </div>

        {/* 22 Core Brands */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
            <NeoBadge color="lime">22 BRAND UTAMA</NeoBadge>
            <strong style={{ fontSize: '14px', fontWeight: 900 }}>
              Bank, E-Wallet, QRIS, E-Commerce, Minimarket & Merchant (Logo Resmi vs Fallback Inisial)
            </strong>
          </div>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(175px, 1fr))',
              gap: '14px',
            }}
          >
            {CORE_22_BRANDS.map((brand) => (
              <BrandComparisonCard key={brand} brand={brand} />
            ))}
          </div>
        </div>

        {/* 8 Tagihan & Operator Icons */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', paddingTop: '8px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
            <NeoBadge color="mint">8 LAYANAN & OPERATOR</NeoBadge>
            <strong style={{ fontSize: '14px', fontWeight: 900 }}>
              Tagihan Rutin & Operator Seluler (Logo Resmi vs Fallback Inisial)
            </strong>
          </div>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(175px, 1fr))',
              gap: '14px',
            }}
          >
            {SERVICE_8_ICONS.map((brand) => (
              <BrandComparisonCard key={brand} brand={brand} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
