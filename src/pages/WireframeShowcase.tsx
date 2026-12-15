import React from 'react';
import '../styles/wireframe.css';
import { WfFlowArrow } from './wireframe/WireframePrimitives';
import {
  W01SplashWelcome,
  W02PinVerification,
  W03RoleSelection,
  W04OrtuHome,
  W05OrtuTopUpControl,
  W06OrtuAnalytics,
  W07OrtuHistory,
  W08OrtuSettings,
  W09AnakHome,
  W10AnakQrisDisplay,
  W11AnakTransferVA,
  W12AnakServices,
  W13AnakSavings,
  W14BiometricSheet,
  W15TransactionReceipt,
} from './wireframe/WireframeScreens';

interface WireframeRowHeaderProps {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
}

const WireframeRowHeader: React.FC<WireframeRowHeaderProps> = ({ id, tag, title, subtitle }) => (
  <div id={id} className="wf-row-header">
    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
      <span className="wf-chip-active">{tag}</span>
      <h2 style={{ margin: 0, fontSize: '20px', fontWeight: 800, color: '#111827' }}>{title}</h2>
    </div>
    <span style={{ fontSize: '13px', fontWeight: 500, color: '#4B5563' }}>{subtitle}</span>
  </div>
);

export const WireframeShowcase: React.FC = () => (
  <div className="wf-root">
    <div className="wf-board">
      {/* Top Information Architecture Board Header */}
      <header className="wf-board-header">
        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
            <span className="wf-chip-active">LOW-FIDELITY WIREFRAME</span>
            <h1 style={{ margin: 0, fontSize: '22px', fontWeight: 800, letterSpacing: '-0.02em' }}>
              SakuBareng — UX Architecture & User Flows (/wireframe)
            </h1>
          </div>
          <span style={{ fontSize: '13px', fontWeight: 500, color: '#4B5563' }}>
            15 layar mobile (390×844px) • gap horizontal 80px • palet monokrom (#FFFFFF / #F3F4F6 / #9CA3AF / #111827) • tanpa animasi
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
          <a href="#wf-row-1" className="wf-btn-secondary" style={{ height: '38px', textDecoration: 'none' }}>Row 1: Auth</a>
          <a href="#wf-row-2" className="wf-btn-secondary" style={{ height: '38px', textDecoration: 'none' }}>Row 2: Ortu</a>
          <a href="#wf-row-3" className="wf-btn-secondary" style={{ height: '38px', textDecoration: 'none' }}>Row 3: Anak</a>
          <a href="#wf-row-4" className="wf-btn-secondary" style={{ height: '38px', textDecoration: 'none' }}>Row 4: Modals</a>
          <button
            type="button"
            className="wf-btn-primary"
            style={{ height: '38px', cursor: 'pointer' }}
            onClick={() => {
              window.location.href = '/';
            }}
          >
            ← Kembali ke Aplikasi
          </button>
        </div>
      </header>

      {/* ROW 1 — Entry & Authentication Flow */}
      <section className="wf-row-section">
        <WireframeRowHeader
          id="wf-row-1"
          tag="ROW 1 • 3 LAYAR"
          title="Entry & Authentication Flow"
          subtitle="Alur masuk aplikasi: halaman pembuka, gerbang verifikasi PIN / biometrik, dan pemilihan peran Orang Tua vs Anak."
        />
        <div className="wf-flow-row">
          <W01SplashWelcome />
          <WfFlowArrow label="Masuk / Daftar" />
          <W02PinVerification />
          <WfFlowArrow label="PIN Valid" />
          <W03RoleSelection />
        </div>
      </section>

      {/* ROW 2 — Parent Mode (Ortu) Flow */}
      <section className="wf-row-section">
        <WireframeRowHeader
          id="wf-row-2"
          tag="ROW 2 • 5 LAYAR"
          title="Parent Mode (Ortu) Flow"
          subtitle="Dasbor wali utama dengan switcher anak flat, manajemen top-up & limit, analitik rentang tanggal, riwayat dropdown, dan pengaturan keamanan."
        />
        <div className="wf-flow-row">
          <W04OrtuHome />
          <WfFlowArrow label="Top-Up / Limit" />
          <W05OrtuTopUpControl />
          <WfFlowArrow label="Statistik" />
          <W06OrtuAnalytics />
          <WfFlowArrow label="Riwayat" />
          <W07OrtuHistory />
          <WfFlowArrow label="Profil" />
          <W08OrtuSettings />
        </div>
      </section>

      {/* ROW 3 — Child Mode (Anak) Flow */}
      <section className="wf-row-section">
        <WireframeRowHeader
          id="wf-row-3"
          tag="ROW 3 • 5 LAYAR"
          title="Child Mode (Anak) Flow"
          subtitle="Dasbor anak bebas kontrol admin ortu, QRIS Tampil, Virtual Account & transfer bank/e-wallet, kisi layanan transaksi, serta tabungan dengan pemilih tanggal."
        />
        <div className="wf-flow-row">
          <W09AnakHome />
          <WfFlowArrow label="QRIS" />
          <W10AnakQrisDisplay />
          <WfFlowArrow label="Bayar VA" />
          <W11AnakTransferVA />
          <WfFlowArrow label="5 Layanan" />
          <W12AnakServices />
          <WfFlowArrow label="Tabungan" />
          <W13AnakSavings />
        </div>
      </section>

      {/* ROW 4 — Modals & Edge States */}
      <section className="wf-row-section">
        <WireframeRowHeader
          id="wf-row-4"
          tag="ROW 4 • 2 LAYAR"
          title="Modals & Edge States"
          subtitle="Bottom sheet verifikasi biometrik dengan fallback ke PIN 6 digit dan layar konfirmasi struk transaksi berhasil."
        />
        <div className="wf-flow-row">
          <W14BiometricSheet />
          <WfFlowArrow label="Terverifikasi" />
          <W15TransactionReceipt />
        </div>
      </section>
    </div>
  </div>
);
