import React from 'react';
import {
  WfBottomNav,
  WfPhoneFrame,
  WfPlaceholder,
  WfToggle,
  WfTopHeader,
  WfTxRow,
} from './WireframePrimitives';

/* ============================================================================
 * ROW 1 — ENTRY & AUTHENTICATION FLOW (W01 - W03)
 * ============================================================================ */

export const W01SplashWelcome: React.FC = () => (
  <WfPhoneFrame
    idLabel="W01_Splash_Welcome"
    stateTag="Entry"
    noteTitle="Hierarki & UX — Splash / Onboarding"
    noteItems={[
      'Fokus utama: proporsi nilai SakuBareng & 2 CTA (Masuk vs Daftar).',
      'Tanpa scroll berlebih: seluruh konten utama tampil di atas lipatan 844px.',
    ]}
  >
    <div className="wf-body" style={{ justifyContent: 'space-between', paddingTop: '36px', paddingBottom: '24px' }}>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px', textAlign: 'center' }}>
        <WfPlaceholder label="[App Logo]" width={108} height={108} />
        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          <strong style={{ fontSize: '26px', fontWeight: 800, letterSpacing: '-0.02em' }}>SakuBareng</strong>
          <span style={{ fontSize: '13.5px', fontWeight: 500, color: '#9CA3AF', lineHeight: 1.45 }}>
            Dompet digital uang saku keluarga. Transparan, terkontrol, dan terarah.
          </span>
        </div>

        <div className="wf-surface" style={{ width: '100%', textAlign: 'left', gap: '10px' }}>
          <strong style={{ fontSize: '12px', fontWeight: 800 }}>Pilar Fitur Utama</strong>
          {[
            '1. Kontrol limit & persetujuan real-time oleh Orang Tua',
            '2. QRIS, Virtual Account & layanan transaksi harian Anak',
            '3. Target tabungan tujuan dengan tenggat terukur',
          ].map((line) => (
            <span key={line} style={{ fontSize: '12px', fontWeight: 500, color: '#111827' }}>
              {line}
            </span>
          ))}
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <div className="wf-btn-primary">Masuk ke Akun</div>
        <div className="wf-btn-secondary">Daftar Akun Baru</div>
        <span style={{ fontSize: '11px', textAlign: 'center', color: '#9CA3AF' }}>
          Dilindungi PIN 6 digit & verifikasi biometrik perangkat
        </span>
      </div>
    </div>
  </WfPhoneFrame>
);

export const W02PinVerification: React.FC = () => (
  <WfPhoneFrame
    idLabel="W02_PIN_Verification"
    stateTag="Auth Gate"
    noteTitle="Hierarki & UX — Verifikasi PIN & Biometrik"
    noteItems={[
      '6 kotak PIN menampilkan progres input (3 terisi, 3 kosong).',
      'Tombol pemicu Biometrik ditempatkan di atas keypad untuk akses cepat.',
    ]}
  >
    <WfTopHeader title="Verifikasi Keamanan" subtitle="Masukkan PIN 6 digit Anda" showBack />
    <div className="wf-body" style={{ justifyContent: 'space-between', paddingTop: '20px', paddingBottom: '20px' }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', alignItems: 'center' }}>
        <div className="wf-surface" style={{ width: '100%', alignItems: 'center', gap: '4px' }}>
          <strong style={{ fontSize: '13px', fontWeight: 800 }}>Akun: Ibu Sari / Raka</strong>
          <span style={{ fontSize: '11.5px', color: '#9CA3AF' }}>Akses masuk ke dompet keluarga</span>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: '8px', width: '100%' }}>
          {[true, true, true, false, false, false].map((filled, idx) => (
            <div
              key={idx}
              style={{
                height: '48px',
                borderRadius: '10px',
                border: '1.5px solid #111827',
                background: filled ? '#111827' : '#FFFFFF',
                color: filled ? '#FFFFFF' : '#9CA3AF',
                display: 'grid',
                placeItems: 'center',
                fontSize: '16px',
                fontWeight: 800,
              }}
            >
              {filled ? '•' : ''}
            </div>
          ))}
        </div>

        <div className="wf-btn-secondary" style={{ width: '100%', gap: '10px' }}>
          <WfPlaceholder label="[Bio]" width={28} height={24} crosshair />
          <span>Gunakan Sidik Jari / Face ID</span>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '8px' }}>
        {['1', '2', '3', '4', '5', '6', '7', '8', '9', 'Ulangi', '0', '⌫'].map((k) => (
          <div
            key={k}
            style={{
              height: '48px',
              borderRadius: '10px',
              border: '1.5px solid #111827',
              background: k === 'Ulangi' || k === '⌫' ? '#F3F4F6' : '#FFFFFF',
              display: 'grid',
              placeItems: 'center',
              fontSize: k === 'Ulangi' ? '12px' : '16px',
              fontWeight: 700,
            }}
          >
            {k}
          </div>
        ))}
      </div>
    </div>
  </WfPhoneFrame>
);

export const W03RoleSelection: React.FC = () => (
  <WfPhoneFrame
    idLabel="W03_Role_Selection"
    stateTag="Routing"
    noteTitle="Hierarki & UX — Pemisahan Alur Ortu vs Anak"
    noteItems={[
      'Dua kartu peran sejajar menentukan alur navigasi (Row 2 Ortu / Row 3 Anak).',
      'Menampilkan kapabilitas spesifik sebelum masuk ke setup kode keluarga.',
    ]}
  >
    <WfTopHeader title="Pilih Peran Akun" subtitle="Langkah 1 dari 3 • Pembuatan Keluarga" showBack />
    <div className="wf-body" style={{ justifyContent: 'space-between' }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
        <div className="wf-card" style={{ borderWidth: '2px', background: '#F3F4F6' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <WfPlaceholder label="[Icon]" width={42} height={42} />
              <div>
                <strong style={{ fontSize: '15px', fontWeight: 800, display: 'block' }}>Akun Orang Tua</strong>
                <span style={{ fontSize: '11.5px', color: '#9CA3AF' }}>Wali Utama • Pengelola Dana</span>
              </div>
            </div>
            <span className="wf-chip-active">Dipilih</span>
          </div>
          <hr className="wf-divider" />
          <span style={{ fontSize: '12px', fontWeight: 500 }}>• Top-up saldo utama & atur batas harian anak</span>
          <span style={{ fontSize: '12px', fontWeight: 500 }}>• Setujui / tolak permintaan dana & pantau statistik</span>
        </div>

        <div className="wf-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <WfPlaceholder label="[Icon]" width={42} height={42} />
              <div>
                <strong style={{ fontSize: '15px', fontWeight: 800, display: 'block' }}>Akun Anak / Mahasiswa</strong>
                <span style={{ fontSize: '11.5px', color: '#9CA3AF' }}>Penerima Uang Saku</span>
              </div>
            </div>
            <span className="wf-chip">Pilih</span>
          </div>
          <hr className="wf-divider" />
          <span style={{ fontSize: '12px', fontWeight: 500 }}>• Bayar QRIS, Virtual Account, tagihan & pulsa</span>
          <span style={{ fontSize: '12px', fontWeight: 500 }}>• Kelola tabungan tujuan & ajukan tambahan dana</span>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <div className="wf-surface" style={{ padding: '10px 12px' }}>
          <span style={{ fontSize: '11.5px', color: '#9CA3AF' }}>
            Catatan IA: Orang Tua membuat kode keluarga (mis. SARI-2026); Anak bergabung lewat kode tersebut.
          </span>
        </div>
        <div className="wf-btn-primary">Lanjutkan Setup Akun</div>
      </div>
    </div>
  </WfPhoneFrame>
);

/* ============================================================================
 * ROW 2 — PARENT MODE (ORTU) FLOW (W04 - W08)
 * ============================================================================ */

export const W04OrtuHome: React.FC = () => (
  <WfPhoneFrame
    idLabel="W04_Ortu_Home"
    stateTag="Raka Active"
    noteTitle="Hierarki & UX — Beranda Orang Tua"
    noteItems={[
      'Switcher anak flat simetris di atas kartu saldo agar konteks anak jelas.',
      'Grafik 7 hari tetap ringkas + tautan langsung ke halaman Analitik.',
    ]}
  >
    <WfTopHeader title="Halo, Ibu Sari" subtitle="Wali Utama • Keluarga Sari" rightText="[Avatar]" />
    <div className="wf-body" style={{ gap: '10px' }}>
      {/* Flat Symmetrical Child Switcher */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6px', padding: '4px', border: '1.5px solid #111827', borderRadius: '10px', background: '#F3F4F6' }}>
        <div style={{ padding: '6px', borderRadius: '8px', border: '1.5px solid #111827', background: '#111827', color: '#FFFFFF', textAlign: 'center' }}>
          <strong style={{ fontSize: '12.5px', display: 'block' }}>Raka</strong>
          <span style={{ fontSize: '11px' }}>Mahasiswa</span>
        </div>
        <div style={{ padding: '6px', borderRadius: '8px', textAlign: 'center', color: '#9CA3AF' }}>
          <strong style={{ fontSize: '12.5px', display: 'block' }}>Nayla</strong>
          <span style={{ fontSize: '11px' }}>SMA</span>
        </div>
      </div>

      {/* Total Family Balance Card */}
      <div className="wf-surface" style={{ gap: '6px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: '11px', fontWeight: 700, color: '#9CA3AF' }}>SALDO UTAMA KELUARGA</span>
          <span className="wf-chip">+ Top-Up</span>
        </div>
        <strong style={{ fontSize: '24px', fontWeight: 800, fontVariantNumeric: 'tabular-nums' }}>Rp 5.500.000</strong>
        <span style={{ fontSize: '11.5px', color: '#9CA3AF' }}>Saldo Raka: Rp 1.250.000 • Sisa limit hari ini: Rp 62.000</span>
      </div>

      {/* 4-Item Quick Action Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '8px' }}>
        {['Kirim Dana', 'Top-Up', 'Persetujuan', 'Limit'].map((lbl) => (
          <div key={lbl} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' }}>
            <WfPlaceholder label="[Ic]" width={44} height={44} rounded />
            <span style={{ fontSize: '11px', fontWeight: 700, textAlign: 'center' }}>{lbl}</span>
          </div>
        ))}
      </div>

      {/* Compact 7-Day Expense Summary Block */}
      <div className="wf-card" style={{ padding: '10px 12px', gap: '8px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <strong style={{ fontSize: '12.5px' }}>Pengeluaran Raka (7 Hari)</strong>
          <span className="wf-chip">Rp 235.000</span>
        </div>
        <WfPlaceholder label="[7-Day Spend Bar Chart]" height={84} />
        <span style={{ fontSize: '11px', fontWeight: 700, textAlign: 'center', color: '#111827' }}>
          Lihat Statistik Lengkap →
        </span>
      </div>

      {/* Recent Activity */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <strong style={{ fontSize: '12.5px' }}>Aktivitas Terbaru</strong>
          <span style={{ fontSize: '11px', color: '#9CA3AF' }}>Semua →</span>
        </div>
        <WfTxRow brandLabel="[Brand]" title="Kopi Kenangan" subtitle="Hari ini, 10.15 • QRIS" amount="-Rp 28.000" status="Selesai" />
      </div>
    </div>
    <WfBottomNav role="ortu" activeIdx={0} />
  </WfPhoneFrame>
);

export const W05OrtuTopUpControl: React.FC = () => (
  <WfPhoneFrame
    idLabel="W05_Ortu_TopUp_Control"
    stateTag="Control"
    noteTitle="Hierarki & UX — Top-Up, Limit & Persetujuan"
    noteItems={[
      'Menggabungkan sumber dana Top-Up Ortu dengan kontrol limit harian anak.',
      'Kartu permintaan dana menyediakan dua aksi eksplisit: Setujui / Tolak.',
    ]}
  >
    <WfTopHeader title="Top-Up & Kontrol Anak" subtitle="Isi saldo utama & atur limit Raka" showBack />
    <div className="wf-body" style={{ gap: '10px' }}>
      <div className="wf-card">
        <strong style={{ fontSize: '13px', fontWeight: 800 }}>1. Top-Up Saldo Utama</strong>
        <div className="wf-input">
          <span>Rp 500.000</span>
          <span style={{ fontSize: '11px', color: '#9CA3AF' }}>Nominal</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '8px 10px', border: '1.5px solid #111827', borderRadius: '10px', background: '#F3F4F6' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <WfPlaceholder label="[Brand]" width={46} height={30} />
            <span style={{ fontSize: '12px', fontWeight: 700 }}>BCA Virtual Account</span>
          </div>
          <span className="wf-chip">Ubah</span>
        </div>
      </div>

      <div className="wf-card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <strong style={{ fontSize: '13px', fontWeight: 800 }}>2. Batas Harian Raka</strong>
          <WfToggle on={true} />
        </div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '8px 10px', border: '1.5px solid #111827', borderRadius: '10px' }}>
          <span className="wf-chip">-</span>
          <strong style={{ fontSize: '14px', fontVariantNumeric: 'tabular-nums' }}>Rp 100.000 / hari</strong>
          <span className="wf-chip">+</span>
        </div>
      </div>

      <div className="wf-surface">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <strong style={{ fontSize: '13px', fontWeight: 800 }}>3. Permintaan Dana Masuk</strong>
          <span className="wf-chip">Menunggu</span>
        </div>
        <span style={{ fontSize: '12px', fontWeight: 700 }}>Raka • Tambahan Uang Buku (Rp 150.000)</span>
        <span style={{ fontSize: '11.5px', color: '#9CA3AF' }}>Catatan: Pembelian modul praktikum semester 5</span>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
          <div className="wf-btn-secondary">Tolak</div>
          <div className="wf-btn-primary">Setujui Dana</div>
        </div>
      </div>

      <div className="wf-btn-primary" style={{ marginTop: 'auto' }}>Konfirmasi Top-Up & Simpan</div>
    </div>
    <WfBottomNav role="ortu" activeIdx={1} />
  </WfPhoneFrame>
);

export const W06OrtuAnalytics: React.FC = () => (
  <WfPhoneFrame
    idLabel="W06_Ortu_Analytics"
    stateTag="Mingguan"
    noteTitle="Hierarki & UX — Analitik & Rata-Rata Pengeluaran"
    noteItems={[
      'Tab Custom dihapus; rentang tanggal Dari–Sampai tampil langsung di bawah preset.',
      'Menampilkan metrik Rata-Rata Pengeluaran & rincian kategori.',
    ]}
  >
    <WfTopHeader title="Statistik Pengeluaran" subtitle="Pantau pengeluaran anak" showBack />
    <div className="wf-body" style={{ gap: '10px' }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '6px' }}>
        <span className="wf-chip">1 Hari</span>
        <span className="wf-chip-active">Mingguan</span>
        <span className="wf-chip">Bulanan</span>
        <span className="wf-chip">Tahunan</span>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
        <div className="wf-input" style={{ height: '38px' }}>
          <span style={{ fontSize: '11.5px' }}>04/12/2026</span>
          <span style={{ fontSize: '11px', color: '#9CA3AF' }}>[Cal]</span>
        </div>
        <div className="wf-input" style={{ height: '38px' }}>
          <span style={{ fontSize: '11.5px' }}>10/12/2026</span>
          <span style={{ fontSize: '11px', color: '#9CA3AF' }}>[Cal]</span>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
        <div className="wf-surface" style={{ padding: '10px' }}>
          <span style={{ fontSize: '11px', color: '#9CA3AF' }}>Total Keluar</span>
          <strong style={{ fontSize: '16px', fontWeight: 800 }}>Rp 425.000</strong>
        </div>
        <div className="wf-surface" style={{ padding: '10px' }}>
          <span style={{ fontSize: '11px', color: '#9CA3AF' }}>Rata-Rata Pengeluaran</span>
          <strong style={{ fontSize: '16px', fontWeight: 800 }}>Rp 60.700/hr</strong>
        </div>
      </div>

      <WfPlaceholder label="[Category Breakdown Chart]" height={180} />

      <div className="wf-card" style={{ gap: '8px' }}>
        <strong style={{ fontSize: '12.5px' }}>Rincian Kategori</strong>
        {[
          ['Makan & Minum (48%)', 'Rp 204.000'],
          ['Pendidikan (24%)', 'Rp 102.000'],
          ['Transfer (18%)', 'Rp 76.500'],
          ['Lainnya (10%)', 'Rp 42.500'],
        ].map(([cat, amt]) => (
          <div key={cat} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px' }}>
            <span style={{ fontWeight: 600 }}>{cat}</span>
            <strong style={{ fontVariantNumeric: 'tabular-nums' }}>{amt}</strong>
          </div>
        ))}
      </div>
    </div>
    <WfBottomNav role="ortu" activeIdx={0} />
  </WfPhoneFrame>
);

export const W07OrtuHistory: React.FC = () => (
  <WfPhoneFrame
    idLabel="W07_Ortu_History"
    stateTag="Dropdown Open"
    noteTitle="Hierarki & UX — Riwayat & Dropdown Filter"
    noteItems={[
      'Filter chip diganti Dropdown List agar ringkas dan skalabel.',
      'Menampilkan state dropdown terbuka dengan daftar kategori & status.',
    ]}
  >
    <WfTopHeader title="Aktivitas Keluarga" subtitle="Semua transaksi tercatat" showBack />
    <div className="wf-body" style={{ gap: '10px' }}>
      <div className="wf-input">
        <span style={{ color: '#9CA3AF', fontWeight: 500 }}>Cari merchant, anak, nominal...</span>
        <span style={{ fontSize: '11px', color: '#9CA3AF' }}>[Search]</span>
      </div>

      {/* Active Dropdown Filter Wireframe */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
        <div className="wf-input" style={{ background: '#F3F4F6' }}>
          <strong style={{ fontSize: '12.5px' }}>Filter: Semua Kategori</strong>
          <span style={{ fontSize: '12px', fontWeight: 800 }}>▲</span>
        </div>
        <div className="wf-card" style={{ padding: '6px', gap: '4px' }}>
          {[
            ['Semua Kategori & Status', true],
            ['Pengeluaran Anak (QRIS / VA)', false],
            ['Top-Up & Transfer Masuk', false],
            ['Menunggu Persetujuan Ortu', false],
          ].map(([opt, selected]) => (
            <div
              key={String(opt)}
              style={{
                padding: '6px 10px',
                borderRadius: '8px',
                background: selected ? '#111827' : '#FFFFFF',
                color: selected ? '#FFFFFF' : '#111827',
                fontSize: '12px',
                fontWeight: selected ? 700 : 500,
                display: 'flex',
                justifyContent: 'space-between',
              }}
            >
              <span>{opt}</span>
              {selected && <span>✓</span>}
            </div>
          ))}
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        <WfTxRow brandLabel="[Brand]" title="Kopi Kenangan" subtitle="Hari ini, 10.15 • Raka" amount="-Rp 28.000" status="QRIS" />
        <WfTxRow brandLabel="[Brand]" title="Gramedia Matraman" subtitle="Hari ini, 08.40 • Raka" amount="-Rp 85.000" status="QRIS" />
        <WfTxRow brandLabel="[Brand]" title="Top-Up BCA VA" subtitle="Kemarin, 14.20 • Ibu Sari" amount="+Rp 2.000.000" status="Masuk" />
      </div>
    </div>
    <WfBottomNav role="ortu" activeIdx={0} />
  </WfPhoneFrame>
);

export const W08OrtuSettings: React.FC = () => (
  <WfPhoneFrame
    idLabel="W08_Ortu_Settings"
    stateTag="Settings"
    noteTitle="Hierarki & UX — Pengaturan Profil & Keamanan Ortu"
    noteItems={[
      'Mengelola data profil wali, daftar anak terhubung, & kontrol keamanan.',
      'Toggle Biometrik & Ubah PIN 6 digit tersimpan persisten per akun.',
    ]}
  >
    <WfTopHeader title="Profil & Keamanan" subtitle="Pengaturan akun Orang Tua" />
    <div className="wf-body" style={{ gap: '10px' }}>
      <div className="wf-surface" style={{ flexDirection: 'row', alignItems: 'center', gap: '12px' }}>
        <WfPlaceholder label="[Avatar]" width={52} height={52} rounded />
        <div style={{ flex: 1, minWidth: 0 }}>
          <strong style={{ fontSize: '14px', display: 'block' }}>Ibu Sari</strong>
          <span style={{ fontSize: '11.5px', color: '#9CA3AF', display: 'block' }}>Kode Keluarga: SARI-2026</span>
        </div>
        <span className="wf-chip">Edit Profil</span>
      </div>

      <div className="wf-card">
        <strong style={{ fontSize: '12.5px' }}>Akun Anak Terhubung</strong>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '12px' }}>
          <span>Raka (Mahasiswa)</span>
          <span className="wf-chip">Limit: Rp 100rb/hr</span>
        </div>
        <hr className="wf-divider" />
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '12px' }}>
          <span>Nayla (SMA)</span>
          <span className="wf-chip">Limit: Rp 50rb/hr</span>
        </div>
      </div>

      <div className="wf-card" style={{ gap: '10px' }}>
        <strong style={{ fontSize: '12.5px' }}>Keamanan Transaksi</strong>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <strong style={{ fontSize: '12.5px', display: 'block' }}>Verifikasi Biometrik</strong>
            <span style={{ fontSize: '11px', color: '#9CA3AF' }}>Sidik Jari / Face ID saat konfirmasi</span>
          </div>
          <WfToggle on={true} />
        </div>
        <hr className="wf-divider" />
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <strong style={{ fontSize: '12.5px', display: 'block' }}>Wajib PIN Persetujuan</strong>
            <span style={{ fontSize: '11px', color: '#9CA3AF' }}>PIN 6 digit untuk pencairan dana</span>
          </div>
          <WfToggle on={true} />
        </div>
        <div className="wf-btn-secondary">Ubah PIN Transaksi (6 Digit)</div>
      </div>

      <div className="wf-btn-secondary" style={{ marginTop: 'auto' }}>Keluar dari Akun</div>
    </div>
    <WfBottomNav role="ortu" activeIdx={3} />
  </WfPhoneFrame>
);

/* ============================================================================
 * ROW 3 — CHILD MODE (ANAK) FLOW (W09 - W13)
 * ============================================================================ */

export const W09AnakHome: React.FC = () => (
  <WfPhoneFrame
    idLabel="W09_Anak_Home"
    stateTag="Child Only"
    noteTitle="Hierarki & UX — Beranda Anak (Bebas Kontrol Ortu)"
    noteItems={[
      'Saldo Ortu, switcher anak & kontrol admin tidak muncul di mode Anak.',
      'Akses cepat fokus ke QRIS, VA, Transfer, Minta Uang & 5 layanan harian.',
    ]}
  >
    <WfTopHeader title="Halo, Raka" subtitle="Keluarga Sari • Mahasiswa" rightText="[Avatar]" />
    <div className="wf-body" style={{ gap: '10px' }}>
      <div className="wf-surface" style={{ gap: '8px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: '11px', fontWeight: 700, color: '#9CA3AF' }}>SALDO UANG SAKU KAMU</span>
          <span className="wf-chip">Metode Bayar →</span>
        </div>
        <strong style={{ fontSize: '24px', fontWeight: 800, fontVariantNumeric: 'tabular-nums' }}>Rp 1.250.000</strong>
        <div style={{ width: '100%', height: '8px', borderRadius: '9999px', border: '1.5px solid #111827', background: '#FFFFFF', overflow: 'hidden' }}>
          <div style={{ width: '38%', height: '100%', background: '#111827' }} />
        </div>
        <span style={{ fontSize: '11px', color: '#9CA3AF' }}>Terpakai Rp 38.000 dari batas harian Rp 100.000</span>
      </div>

      {/* Quick Payment & Transfer Triggers */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '8px' }}>
        {['Bayar QRIS', 'Bayar VA', 'Transfer', 'Minta Uang'].map((lbl) => (
          <div key={lbl} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' }}>
            <WfPlaceholder label="[Ic]" width={44} height={44} rounded />
            <span style={{ fontSize: '11px', fontWeight: 700, textAlign: 'center' }}>{lbl}</span>
          </div>
        ))}
      </div>

      {/* Compact 5-Service Strip */}
      <div className="wf-card" style={{ padding: '10px 12px', gap: '8px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <strong style={{ fontSize: '12.5px' }}>Layanan Transaksi</strong>
          <span style={{ fontSize: '11px', color: '#9CA3AF' }}>5 Fitur →</span>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '6px' }}>
          {['Tagihan', 'Pulsa', 'E-Wallet', 'Patungan', 'Hadiah'].map((s) => (
            <div key={s} style={{ padding: '6px 2px', border: '1.5px solid #111827', borderRadius: '8px', textAlign: 'center', fontSize: '11px', fontWeight: 700, background: '#F3F4F6' }}>
              {s}
            </div>
          ))}
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <strong style={{ fontSize: '12.5px' }}>Transaksi Terakhir</strong>
          <span style={{ fontSize: '11px', color: '#9CA3AF' }}>Riwayat →</span>
        </div>
        <WfTxRow brandLabel="[Brand]" title="Kantin Kampus" subtitle="Hari ini, 12.10 • QRIS" amount="-Rp 18.000" status="Selesai" />
        <WfTxRow brandLabel="[Brand]" title="Kiriman Ibu Sari" subtitle="Kemarin, 08.00 • Masuk" amount="+Rp 250.000" status="Masuk" />
      </div>
    </div>
    <WfBottomNav role="anak" activeIdx={0} />
  </WfPhoneFrame>
);

export const W10AnakQrisDisplay: React.FC = () => (
  <WfPhoneFrame
    idLabel="W10_Anak_QRIS_Display"
    stateTag="QRIS Tampil"
    noteTitle="Hierarki & UX — QRIS Tampil (Customer-Presented)"
    noteItems={[
      'Beralih mudah antara Scan QRIS kamera & QRIS Tampil untuk kasir fisik.',
      'Kode QR, nominal, status timer, dan sumber dana tampil kontras.',
    ]}
  >
    <WfTopHeader title="Pembayaran QRIS" subtitle="Scan merchant atau tunjukkan QR ke kasir" showBack />
    <div className="wf-body" style={{ gap: '12px' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6px', padding: '4px', border: '1.5px solid #111827', borderRadius: '10px', background: '#F3F4F6' }}>
        <div style={{ padding: '8px', textAlign: 'center', fontSize: '12px', fontWeight: 700, color: '#9CA3AF' }}>Scan QRIS</div>
        <div style={{ padding: '8px', textAlign: 'center', fontSize: '12px', fontWeight: 700, background: '#111827', color: '#FFFFFF', borderRadius: '8px' }}>QRIS Tampil</div>
      </div>

      <div className="wf-card" style={{ alignItems: 'center', gap: '12px', padding: '16px' }}>
        <span className="wf-chip">Kasir Indomaret / Alfamart</span>
        <WfPlaceholder label="[QRIS Code Matrix]" width={176} height={176} />
        <div style={{ textAlign: 'center' }}>
          <span style={{ fontSize: '11.5px', color: '#9CA3AF', display: 'block' }}>Nominal Pembayaran</span>
          <strong style={{ fontSize: '22px', fontWeight: 800, fontVariantNumeric: 'tabular-nums' }}>Rp 45.000</strong>
        </div>
        <div className="wf-surface" style={{ width: '100%', flexDirection: 'row', justifyContent: 'space-between', padding: '8px 12px' }}>
          <span style={{ fontSize: '11.5px', fontWeight: 700 }}>Status Kode Aktif</span>
          <strong style={{ fontSize: '11.5px', fontVariantNumeric: 'tabular-nums' }}>Berlaku 04:32</strong>
        </div>
      </div>

      <div className="wf-card" style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ fontSize: '12px', fontWeight: 600 }}>Sumber Dana</span>
        <strong style={{ fontSize: '12.5px' }}>Dompet Raka (Rp 1.250.000)</strong>
      </div>

      <div className="wf-btn-primary" style={{ marginTop: 'auto' }}>Perbarui Kode QR</div>
    </div>
    <WfBottomNav role="anak" activeIdx={0} />
  </WfPhoneFrame>
);

export const W11AnakTransferVA: React.FC = () => (
  <WfPhoneFrame
    idLabel="W11_Anak_Transfer_VA"
    stateTag="VA & Transfer"
    noteTitle="Hierarki & UX — Transfer Bank & Virtual Account"
    noteItems={[
      'Mendukung transfer sesama keluarga, rekening bank umum & kode VA.',
      'Menampilkan info batas transaksi anak sebelum verifikasi biometrik/PIN.',
    ]}
  >
    <WfTopHeader title="Transfer & Bayar VA" subtitle="Kirim ke bank, e-wallet, atau Virtual Account" showBack />
    <div className="wf-body" style={{ gap: '10px' }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '6px' }}>
        <span className="wf-chip">Keluarga</span>
        <span className="wf-chip">Rek. Bank</span>
        <span className="wf-chip-active">Virtual Account</span>
      </div>

      <div className="wf-card" style={{ gap: '10px' }}>
        <strong style={{ fontSize: '12px' }}>Penyedia / Tujuan Bank & E-Wallet</strong>
        <div className="wf-input">
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <WfPlaceholder label="[Brand]" width={46} height={28} />
            <span>Shopee / BCA Virtual Account</span>
          </div>
          <span>▾</span>
        </div>

        <strong style={{ fontSize: '12px' }}>Nomor Virtual Account / Rekening</strong>
        <div className="wf-input">
          <span style={{ fontVariantNumeric: 'tabular-nums' }}>8801 0812 3456 7890</span>
          <span className="wf-chip">Cek</span>
        </div>

        <strong style={{ fontSize: '12px' }}>Nominal Pembayaran</strong>
        <div className="wf-input">
          <strong style={{ fontSize: '16px', fontVariantNumeric: 'tabular-nums' }}>Rp 120.000</strong>
          <span style={{ fontSize: '11px', color: '#9CA3AF' }}>Saldo Rp 1,25jt</span>
        </div>

        <div style={{ display: 'flex', gap: '6px' }}>
          <span className="wf-chip">Rp 50rb</span>
          <span className="wf-chip-active">Rp 120rb</span>
          <span className="wf-chip">Rp 250rb</span>
        </div>
      </div>

      <div className="wf-surface" style={{ padding: '10px 12px' }}>
        <span style={{ fontSize: '11.5px', fontWeight: 700 }}>Penerima Terdeteksi: ShopeePay Checkout</span>
        <span style={{ fontSize: '11px', color: '#9CA3AF' }}>Biaya admin: Gratis • Verifikasi: Biometrik / PIN</span>
      </div>

      <div className="wf-btn-primary" style={{ marginTop: 'auto' }}>Lanjut Konfirmasi Pembayaran</div>
    </div>
    <WfBottomNav role="anak" activeIdx={0} />
  </WfPhoneFrame>
);

export const W12AnakServices: React.FC = () => (
  <WfPhoneFrame
    idLabel="W12_Anak_Services"
    stateTag="Services"
    noteTitle="Hierarki & UX — Pusat Layanan Transaksi Anak"
    noteItems={[
      'Kisi 2×2 untuk 4 fitur utama (Tagihan, Pulsa, Split Bill, Gift) + E-Wallet.',
      'Semua produk/operator memakai slot [Brand Icon] sebelum masuk form detail.',
    ]}
  >
    <WfTopHeader title="Layanan Transaksi" subtitle="Bayar tagihan, pulsa, patungan & hadiah" showBack />
    <div className="wf-body" style={{ gap: '12px' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
        {[
          ['Bayar Tagihan', 'Listrik PLN, PDAM, Wi-Fi, Kampus'],
          ['Beli Pulsa & Data', 'Telkomsel, Indosat, XL, Tri, SF'],
          ['Split Bill (Patungan)', 'Bagi tagihan rata / atur sendiri'],
          ['Gift / Hadiah', 'Kirim saldo dengan kartu ucapan'],
        ].map(([title, desc]) => (
          <div key={title} className="wf-card" style={{ gap: '8px' }}>
            <WfPlaceholder label="[Service Icon]" width={48} height={36} />
            <strong style={{ fontSize: '13px', fontWeight: 800 }}>{title}</strong>
            <span style={{ fontSize: '11px', color: '#9CA3AF', lineHeight: 1.35 }}>{desc}</span>
          </div>
        ))}
      </div>

      <div className="wf-surface" style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <WfPlaceholder label="[Brand]" width={48} height={34} />
          <div>
            <strong style={{ fontSize: '13px', display: 'block' }}>Transfer E-Wallet</strong>
            <span style={{ fontSize: '11px', color: '#9CA3AF' }}>GoPay, OVO, DANA, ShopeePay</span>
          </div>
        </div>
        <span className="wf-chip">Buka →</span>
      </div>

      <div className="wf-card">
        <strong style={{ fontSize: '12.5px' }}>Pintasan Operator & Tagihan</strong>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '8px' }}>
          {['[PLN]', '[PDAM]', '[Wi-Fi]', '[Telkom]'].map((b) => (
            <WfPlaceholder key={b} label={b} height={42} />
          ))}
        </div>
      </div>
    </div>
    <WfBottomNav role="anak" activeIdx={0} />
  </WfPhoneFrame>
);

export const W13AnakSavings: React.FC = () => (
  <WfPhoneFrame
    idLabel="W13_Anak_Savings"
    stateTag="Date Picker"
    noteTitle="Hierarki & UX — Tabungan & Pemilih Tanggal Target"
    noteItems={[
      'Akses tabungan dipusatkan ke 1 jalur (Bottom Nav) dengan progres target.',
      'Menampilkan input & panel Kalender (Date Picker) untuk tenggat waktu.',
    ]}
  >
    <WfTopHeader title="Tabungan Tujuan" subtitle="Kelola target & pilih tanggal tercapai" />
    <div className="wf-body" style={{ gap: '10px' }}>
      <div className="wf-card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <strong style={{ fontSize: '13.5px' }}>Laptop Kuliah</strong>
          <span className="wf-chip">65%</span>
        </div>
        <div style={{ width: '100%', height: '8px', borderRadius: '9999px', border: '1.5px solid #111827', background: '#F3F4F6', overflow: 'hidden' }}>
          <div style={{ width: '65%', height: '100%', background: '#111827' }} />
        </div>
        <span style={{ fontSize: '11px', color: '#9CA3AF' }}>Rp 4.550.000 / Rp 7.000.000 • Target 15 Agu 2027</span>
      </div>

      <div className="wf-card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <strong style={{ fontSize: '13.5px' }}>Sepatu Olahraga</strong>
          <span className="wf-chip">40%</span>
        </div>
        <div style={{ width: '100%', height: '8px', borderRadius: '9999px', border: '1.5px solid #111827', background: '#F3F4F6', overflow: 'hidden' }}>
          <div style={{ width: '40%', height: '100%', background: '#111827' }} />
        </div>
        <span style={{ fontSize: '11px', color: '#9CA3AF' }}>Rp 320.000 / Rp 800.000 • Target 20 Mei 2027</span>
      </div>

      {/* Inline Date Picker State */}
      <div className="wf-surface" style={{ gap: '8px' }}>
        <strong style={{ fontSize: '12.5px' }}>Tujuan Baru — Pilih Target Waktu</strong>
        <div className="wf-input" style={{ height: '38px' }}>
          <span>15 / 08 / 2027</span>
          <span style={{ fontSize: '11px', color: '#9CA3AF' }}>[Calendar]</span>
        </div>
        <div className="wf-card" style={{ padding: '8px', gap: '6px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11.5px', fontWeight: 700 }}>
            <span>‹</span>
            <span>Agustus 2027</span>
            <span>›</span>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '4px', textAlign: 'center', fontSize: '11px' }}>
            {['S', 'S', 'R', 'K', 'J', 'S', 'M'].map((d, i) => (
              <strong key={i} style={{ color: '#9CA3AF' }}>{d}</strong>
            ))}
            {Array.from({ length: 14 }).map((_, idx) => {
              const day = idx + 9;
              const selected = day === 15;
              return (
                <span
                  key={day}
                  style={{
                    padding: '3px 0',
                    borderRadius: '6px',
                    border: selected ? '1.5px solid #111827' : '1px solid transparent',
                    background: selected ? '#111827' : 'transparent',
                    color: selected ? '#FFFFFF' : '#111827',
                    fontWeight: selected ? 800 : 500,
                  }}
                >
                  {day}
                </span>
              );
            })}
          </div>
        </div>
      </div>

      <div className="wf-btn-primary" style={{ marginTop: 'auto' }}>Simpan Target Tabungan</div>
    </div>
    <WfBottomNav role="anak" activeIdx={2} />
  </WfPhoneFrame>
);

/* ============================================================================
 * ROW 4 — MODALS & EDGE STATES (W14 - W15)
 * ============================================================================ */

export const W14BiometricSheet: React.FC = () => (
  <WfPhoneFrame
    idLabel="W14_Biometric_Sheet"
    stateTag="Bottom Sheet"
    noteTitle="Hierarki & UX — Bottom Sheet Biometrik & Fallback PIN"
    noteItems={[
      'Overlay menggunakan solid scrim rgba(17,24,39,0.32) tanpa backdrop blur.',
      'Menyediakan tombol fallback "Gunakan PIN" saat sensor gagal/dibatalkan.',
    ]}
  >
    <div style={{ flex: 1, position: 'relative', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', background: 'rgba(17, 24, 39, 0.32)', padding: '14px' }}>
      {/* Dimmed background context indicator */}
      <div style={{ position: 'absolute', top: '24px', left: '20px', right: '20px', opacity: 0.65 }}>
        <div className="wf-card">
          <span style={{ fontSize: '12px', color: '#9CA3AF' }}>Layar di belakang: Konfirmasi Bayar QRIS</span>
        </div>
      </div>

      {/* Bottom Sheet Card */}
      <div className="wf-card" style={{ padding: '16px', gap: '12px', borderRadius: '18px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <strong style={{ fontSize: '15px', fontWeight: 800, display: 'block' }}>Verifikasi Biometrik</strong>
            <span style={{ fontSize: '11.5px', color: '#9CA3AF' }}>Konfirmasi pembayaran Raka</span>
          </div>
          <span className="wf-chip">✕</span>
        </div>

        <div className="wf-surface" style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: '12px', fontWeight: 700 }}>QRIS • Kantin Kampus</span>
          <strong style={{ fontSize: '15px', fontWeight: 800, fontVariantNumeric: 'tabular-nums' }}>Rp 18.000</strong>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px', padding: '6px 0' }}>
          <WfPlaceholder label="[Biometric Sensor]" width={88} height={88} rounded />
          <strong style={{ fontSize: '13px' }}>Sidik Jari / Face ID Siap</strong>
          <span style={{ fontSize: '11.5px', color: '#9CA3AF', textAlign: 'center' }}>
            Tempelkan jari atau arahkan wajah untuk mengotorisasi transaksi
          </span>
        </div>

        <div className="wf-btn-primary">Pindai Sidik Jari / Face ID</div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
          <div className="wf-btn-secondary">Gunakan PIN</div>
          <div className="wf-btn-secondary">Batal</div>
        </div>
      </div>
    </div>
  </WfPhoneFrame>
);

export const W15TransactionReceipt: React.FC = () => (
  <WfPhoneFrame
    idLabel="W15_Transaction_Receipt"
    stateTag="Success State"
    noteTitle="Hierarki & UX — Bukti Transaksi & ID Referensi"
    noteItems={[
      'Mengonfirmasi keberhasilan pembayaran dengan ID referensi terstruktur.',
      'Menyediakan aksi Bagikan / Unduh Struk serta CTA utama ke Beranda.',
    ]}
  >
    <WfTopHeader title="Bukti Transaksi" subtitle="Ringkasan pembayaran selesai" />
    <div className="wf-body" style={{ justifyContent: 'space-between', paddingTop: '20px' }}>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px' }}>
        <WfPlaceholder label="[Success Icon]" width={76} height={76} rounded />
        <div style={{ textAlign: 'center' }}>
          <strong style={{ fontSize: '18px', fontWeight: 800, display: 'block' }}>Transaksi Berhasil</strong>
          <span style={{ fontSize: '12px', color: '#9CA3AF' }}>Pembayaran telah diproses seketika</span>
        </div>
        <strong style={{ fontSize: '26px', fontWeight: 800, fontVariantNumeric: 'tabular-nums' }}>Rp 18.000</strong>

        <div className="wf-surface" style={{ width: '100%', gap: '8px' }}>
          {[
            ['ID Referensi', 'SB-20261210-8842'],
            ['Waktu Transaksi', '10 Des 2026 • 12.10 WIB'],
            ['Merchant / Tujuan', 'Kantin Kampus'],
            ['Metode Pembayaran', 'QRIS Statis (Dompet Raka)'],
            ['Status', 'Berhasil & Terverifikasi'],
          ].map(([k, v]) => (
            <div key={k} style={{ display: 'flex', justifyContent: 'space-between', gap: '8px', fontSize: '12px' }}>
              <span style={{ color: '#9CA3AF' }}>{k}</span>
              <strong style={{ textAlign: 'right', fontVariantNumeric: 'tabular-nums' }}>{v}</strong>
            </div>
          ))}
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
          <div className="wf-btn-secondary">Bagikan Struk</div>
          <div className="wf-btn-secondary">Unduh PDF</div>
        </div>
        <div className="wf-btn-primary">Kembali ke Beranda</div>
      </div>
    </div>
  </WfPhoneFrame>
);
