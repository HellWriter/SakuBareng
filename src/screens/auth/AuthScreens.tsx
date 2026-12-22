import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  ChevronRight,
  Clock3,
  Copy,
  GraduationCap,
  RefreshCw,
  Users,
} from 'lucide-react';
import {
  NeoBadge,
  NeoButton,
  NeoCard,
  NeoHeader,
  NeoInput,
  NeoSplitBadge,
  NeoStepper,
  NeoToggle,
  SakuBarengLogo,
} from '../../components/neo';
import { useApp } from '../../state/AppContext';

const StepIndicator: React.FC<{ step: number; total?: number }> = ({ step, total = 3 }) => (
  <div
    role="progressbar"
    aria-label={`Langkah ${step} dari ${total}`}
    aria-valuenow={step}
    aria-valuemin={1}
    aria-valuemax={total}
    style={{ display: 'grid', gridTemplateColumns: `repeat(${total}, 1fr)`, gap: '8px' }}
  >
    {Array.from({ length: total }).map((_, idx) => (
      <div
        key={idx}
        style={{
          height: '8px',
          borderRadius: '9999px',
          border: '2px solid #000000',
          background: idx < step ? 'var(--neo-lime)' : 'var(--neo-surface)',
        }}
      />
    ))}
  </div>
);

export const AuthScreens: React.FC = () => {
  const {
    screen,
    go,
    showToast,
    family,
    updateFamily,
    childrenMap,
    updateLimits,
    setActiveAnakId,
    setSelectedChildId,
  } = useApp();

  const [loginEmail, setLoginEmail] = useState('raka@email.com');
  const [loginPass, setLoginPass] = useState('rahasia123');
  const [loginErr, setLoginErr] = useState<string | null>(null);

  const [parentFullName, setParentFullName] = useState('Ibu Sari');
  const [parentEmail, setParentEmail] = useState('sari@email.com');
  const [parentPass, setParentPass] = useState('rahasia123');
  const [familyNameInput, setFamilyNameInput] = useState(family.familyName);
  const [parentErr, setParentErr] = useState<string | null>(null);

  const [childFullName, setChildFullName] = useState('Raka Pratama');
  const [childEmail, setChildEmail] = useState('raka@email.com');
  const [childPass, setChildPass] = useState('rahasia123');
  const [joinCode, setJoinCode] = useState(family.familyCode);
  const [joinErr, setJoinErr] = useState<string | null>(null);

  useEffect(() => {
    setJoinCode(family.familyCode);
  }, [family.familyCode]);

  const raka = childrenMap.raka;

  if (screen === 'C1') {
    return (
      <div
        className="neo-screen neo-splash-safe"
        style={{
          background: 'var(--neo-mint)',
          justifyContent: 'space-between',
          padding: '20px 16px 24px',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <NeoSplitBadge left="DOMPET" right="KELUARGA" color="lime" />
          <NeoBadge color="white">QRIS • BI</NeoBadge>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px', textAlign: 'center' }}>
          <SakuBarengLogo size={144} />
          <div>
            <h1
              style={{
                margin: 0,
                fontSize: '32px',
                fontWeight: 900,
                letterSpacing: '-0.04em',
                lineHeight: 1.05,
              }}
            >
              SakuBareng
            </h1>
            <p
              style={{
                margin: '8px auto 0',
                maxWidth: '288px',
                fontSize: '14px',
                fontWeight: 600,
                lineHeight: 1.45,
              }}
            >
              Dompet digital uang saku keluarga. Transparan, terkontrol, dan tumbuh bersama.
            </p>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <NeoButton variant="primary" onClick={() => go('C2')}>
            Masuk
          </NeoButton>
          <NeoButton variant="secondary" onClick={() => go('C3')}>
            Daftar Akun Baru
          </NeoButton>
        </div>
      </div>
    );
  }

  if (screen === 'C2') {
    const handleLogin = () => {
      const em = loginEmail.trim().toLowerCase();
      if (!em || loginPass.trim().length < 4) {
        setLoginErr('Masukkan email/nomor HP dan kata sandi minimal 4 karakter.');
        return;
      }
      setLoginErr(null);
      if (em.includes('sari') || em.includes('ortu') || em.includes('ibu')) {
        setSelectedChildId('raka');
        showToast(`Selamat datang kembali, ${family.parentName}`);
        go('B1');
      } else if (em.includes('nayla')) {
        setActiveAnakId('nayla');
        showToast('Selamat datang kembali, Nayla');
        go('A1');
      } else {
        setActiveAnakId('raka');
        showToast('Selamat datang kembali, Raka');
        go('A1');
      }
    };

    return (
      <div className="neo-screen">
        <NeoHeader title="Masuk" subtitle="Masuk ke akun keluarga SakuBareng" backTo="C1" />
        <div className="neo-scroll-body">
          <NeoCard variant="surface" padding="16px" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <NeoInput
              label="Email atau Nomor HP"
              placeholder="nama@email.com"
              value={loginEmail}
              onChange={(e) => {
                setLoginEmail(e.target.value);
                if (loginErr) setLoginErr(null);
              }}
            />
            <NeoInput
              label="Kata Sandi"
              type="password"
              value={loginPass}
              onChange={(e) => {
                setLoginPass(e.target.value);
                if (loginErr) setLoginErr(null);
              }}
              rightHint="Lupa kata sandi?"
              onRightAction={() =>
                showToast('Tautan atur ulang kata sandi telah dikirim ke email terdaftar.')
              }
            />

            {loginErr && (
              <div
                role="alert"
                style={{
                  padding: '8px 12px',
                  borderRadius: '12px',
                  border: '2px solid #000',
                  background: 'var(--neo-orange)',
                  fontSize: '12px',
                  fontWeight: 800,
                }}
              >
                {loginErr}
              </div>
            )}

            <NeoButton variant="primary" onClick={handleLogin}>
              Masuk
            </NeoButton>
          </NeoCard>

          <NeoCard variant="grey" padding="12px 16px" style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <div style={{ fontSize: '12px', fontWeight: 800 }}>Akun Terdaftar di Keluarga Ini</div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
              <NeoButton
                variant="secondary"
                size="sm"
                onClick={() => {
                  setLoginEmail('raka@email.com');
                  setLoginErr(null);
                }}
              >
                raka@email.com
              </NeoButton>
              <NeoButton
                variant="secondary"
                size="sm"
                onClick={() => {
                  setLoginEmail('sari@email.com');
                  setLoginErr(null);
                }}
              >
                sari@email.com
              </NeoButton>
            </div>
          </NeoCard>

          <NeoButton variant="ghost" size="sm" onClick={() => go('C3')}>
            Belum punya akun? Daftar sekarang
          </NeoButton>
        </div>
      </div>
    );
  }

  if (screen === 'C3') {
    return (
      <div className="neo-screen">
        <NeoHeader title="Daftar Sebagai" subtitle="Pilih peran sesuai kebutuhan akun" backTo="C1" />
        <div className="neo-scroll-body">
          <NeoCard
            variant="violet"
            padding="16px"
            onClick={() => go('C4')}
            style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <NeoBadge color="white">ORANG TUA / WALI</NeoBadge>
              <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                <Users size={20} strokeWidth={2.5} />
                <ChevronRight size={18} strokeWidth={2.75} />
              </div>
            </div>
            <div style={{ fontSize: '18px', fontWeight: 900, marginTop: '4px' }}>Akun Orang Tua</div>
            <p style={{ margin: 0, fontSize: '12.5px', fontWeight: 600, lineHeight: 1.45 }}>
              Buat ruang keluarga, jadwalkan uang saku otomatis, atur batas pengeluaran, dan kelola permintaan dana anak.
            </p>
          </NeoCard>

          <NeoCard
            variant="lime"
            padding="16px"
            onClick={() => go('C7')}
            style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <NeoBadge color="white">PELAJAR / MAHASISWA</NeoBadge>
              <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                <GraduationCap size={20} strokeWidth={2.5} />
                <ChevronRight size={18} strokeWidth={2.75} />
              </div>
            </div>
            <div style={{ fontSize: '18px', fontWeight: 900, marginTop: '4px' }}>Akun Anak / Mahasiswa</div>
            <p style={{ margin: 0, fontSize: '12.5px', fontWeight: 600, lineHeight: 1.45 }}>
              Gabung ke keluarga memakai kode undangan, bayar QRIS, transfer keluarga, menabung untuk target, dan ajukan dana.
            </p>
          </NeoCard>

          <NeoButton variant="ghost" size="sm" onClick={() => go('C2')}>
            Sudah punya akun? Masuk
          </NeoButton>
        </div>
      </div>
    );
  }

  if (screen === 'C4') {
    const handleCreateFamily = () => {
      if (!parentFullName.trim() || !parentEmail.trim() || parentPass.trim().length < 6 || !familyNameInput.trim()) {
        setParentErr('Lengkapi seluruh kolom dan gunakan kata sandi minimal 6 karakter.');
        return;
      }
      setParentErr(null);
      updateFamily({
        parentName: parentFullName.trim(),
        parentEmail: parentEmail.trim(),
        familyName: familyNameInput.trim(),
      });
      go('C5');
    };

    return (
      <div className="neo-screen">
        <NeoHeader title="Buat Keluarga" subtitle="Langkah 1 dari 3 • Profil Orang Tua" backTo="C3" />
        <div className="neo-scroll-body">
          <StepIndicator step={1} />
          <NeoInput
            label="Nama Panggilan / Lengkap Anda"
            value={parentFullName}
            onChange={(e) => setParentFullName(e.target.value)}
          />
          <NeoInput
            label="Email Aktif"
            type="email"
            value={parentEmail}
            onChange={(e) => setParentEmail(e.target.value)}
          />
          <NeoInput
            label="Kata Sandi"
            type="password"
            value={parentPass}
            onChange={(e) => setParentPass(e.target.value)}
            rightHint="Min. 6 karakter"
          />
          <NeoInput
            label="Nama Ruang Keluarga"
            value={familyNameInput}
            onChange={(e) => setFamilyNameInput(e.target.value)}
          />
          {parentErr && (
            <div
              role="alert"
              style={{
                padding: '8px 12px',
                borderRadius: '12px',
                border: '2px solid #000',
                background: 'var(--neo-orange)',
                fontSize: '12px',
                fontWeight: 800,
              }}
            >
              {parentErr}
            </div>
          )}
        </div>
        <div className="neo-foot-dock">
          <NeoButton variant="primary" onClick={handleCreateFamily}>
            Buat Keluarga
          </NeoButton>
        </div>
      </div>
    );
  }

  if (screen === 'C5') {
    const handleCopyCode = async () => {
      try {
        await navigator.clipboard?.writeText(family.familyCode);
      } catch {
        // Fallback handled via toast
      }
      showToast(`Kode keluarga ${family.familyCode} berhasil disalin!`);
    };

    return (
      <div className="neo-screen">
        <NeoHeader title="Keluarga Dibuat" subtitle="Langkah 2 dari 3 • Undang Anak" backTo="C4" />
        <div className="neo-scroll-body">
          <StepIndicator step={2} />
          <NeoCard variant="surface" padding="16px" style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div style={{ display: 'grid', placeItems: 'center' }}>
              <CheckCircle2 size={40} strokeWidth={2.5} />
            </div>
            <div>
              <h2 style={{ margin: 0, fontSize: '18px', fontWeight: 900 }}>
                {family.familyName} Siap Digunakan!
              </h2>
              <p style={{ margin: '6px 0 0', fontSize: '12.5px', fontWeight: 600, color: 'var(--neo-muted)', lineHeight: 1.45 }}>
                Bagikan kode keluarga berikut kepada anak Anda. Sesuai UU PDP Pasal 25, setiap pengajuan gabung wajib Anda setujui terlebih dahulu.
              </p>
            </div>
            <div
              style={{
                background: 'var(--neo-lime)',
                border: 'var(--border-hero)',
                borderRadius: '16px',
                padding: '16px',
                fontSize: '26px',
                fontWeight: 900,
                letterSpacing: '0.1em',
              }}
            >
              {family.familyCode}
            </div>
            <NeoButton
              variant="secondary"
              size="sm"
              icon={<Copy size={16} strokeWidth={2.5} />}
              onClick={handleCopyCode}
            >
              Salin & Bagikan Kode
            </NeoButton>
          </NeoCard>
        </div>
        <div className="neo-foot-dock">
          <NeoButton variant="primary" onClick={() => go('C6')}>
            Lanjut Atur Batas Awal
          </NeoButton>
        </div>
      </div>
    );
  }

  if (screen === 'C6') {
    return (
      <div className="neo-screen">
        <NeoHeader title="Atur Batas Awal" subtitle="Langkah 3 dari 3 • Limit & Struk" backTo="C5" />
        <div className="neo-scroll-body">
          <StepIndicator step={3} />
          <NeoCard variant="surface" padding="16px" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <strong style={{ fontSize: '14px', fontWeight: 900 }}>Limit & Uang Saku Awal</strong>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
              <span style={{ fontSize: '12.5px', fontWeight: 700, minWidth: 0 }}>Limit harian</span>
              <NeoStepper
                label="Limit harian"
                value={raka.limits.daily}
                step={25000}
                min={50000}
                max={300000}
                onChange={(v) => updateLimits('raka', { daily: v })}
              />
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
              <span style={{ fontSize: '12.5px', fontWeight: 700, minWidth: 0 }}>Limit bulanan</span>
              <NeoStepper
                label="Limit bulanan"
                value={raka.limits.monthly}
                step={250000}
                min={500000}
                max={5000000}
                onChange={(v) => updateLimits('raka', { monthly: v })}
              />
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
              <span style={{ fontSize: '12.5px', fontWeight: 700, minWidth: 0 }}>Uang saku</span>
              <NeoStepper
                label="Uang saku rutin"
                value={raka.limits.routineAmount}
                step={100000}
                min={100000}
                max={1500000}
                onChange={(v) => updateLimits('raka', { routineAmount: v })}
              />
            </div>
          </NeoCard>

          <NeoCard variant="surface" padding="16px" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <strong style={{ fontSize: '14px', fontWeight: 900 }}>Aturan Transparansi</strong>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px' }}>
              <div style={{ minWidth: 0 }}>
                <div style={{ fontSize: '13px', fontWeight: 800 }}>Wajib unggah struk</div>
                <div style={{ fontSize: '11.5px', fontWeight: 600, color: 'var(--neo-muted)' }}>
                  Maksimal 24 jam setelah transaksi
                </div>
              </div>
              <NeoToggle
                checked={raka.limits.requireReceipt}
                onChange={() => updateLimits('raka', { requireReceipt: !raka.limits.requireReceipt })}
                ariaLabel="Wajib unggah struk"
              />
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px' }}>
              <div style={{ minWidth: 0 }}>
                <div style={{ fontSize: '13px', fontWeight: 800 }}>Notifikasi tiap transaksi</div>
                <div style={{ fontSize: '11.5px', fontWeight: 600, color: 'var(--neo-muted)' }}>
                  Kabar real-time saat anak bertransaksi
                </div>
              </div>
              <NeoToggle
                checked={raka.limits.notifyEveryTx}
                onChange={() => updateLimits('raka', { notifyEveryTx: !raka.limits.notifyEveryTx })}
                ariaLabel="Notifikasi tiap transaksi"
              />
            </div>
          </NeoCard>
        </div>
        <div className="neo-foot-dock">
          <NeoButton variant="primary" onClick={() => go('B1')}>
            Selesai, Buka Ringkasan Keluarga
          </NeoButton>
        </div>
      </div>
    );
  }

  if (screen === 'C7') {
    const handleJoinFamily = () => {
      if (!childFullName.trim() || !childEmail.trim() || childPass.trim().length < 6) {
        setJoinErr('Lengkapi data diri kamu dan buat kata sandi minimal 6 karakter.');
        return;
      }
      if (joinCode.trim().toUpperCase() !== family.familyCode.toUpperCase()) {
        setJoinErr(`Kode keluarga tidak ditemukan. Pastikan kode sesuai undangan orang tua kamu (${family.familyCode}).`);
        return;
      }
      setJoinErr(null);
      go('C8');
    };

    return (
      <div className="neo-screen">
        <NeoHeader title="Gabung Keluarga" subtitle="Masukkan kode dari orang tua kamu" backTo="C3" />
        <div className="neo-scroll-body">
          <NeoInput label="Nama Lengkap Kamu" value={childFullName} onChange={(e) => setChildFullName(e.target.value)} />
          <NeoInput label="Email Kamu" type="email" value={childEmail} onChange={(e) => setChildEmail(e.target.value)} />
          <NeoInput
            label="Kata Sandi"
            type="password"
            value={childPass}
            onChange={(e) => setChildPass(e.target.value)}
            rightHint="Min. 6 karakter"
          />
          <NeoInput
            label="Kode Keluarga"
            value={joinCode}
            onChange={(e) => {
              setJoinCode(e.target.value.toUpperCase());
              if (joinErr) setJoinErr(null);
            }}
            rightHint={`Contoh: ${family.familyCode}`}
            style={{ letterSpacing: '0.08em', fontWeight: 900, background: 'var(--neo-surface)' }}
          />
          {joinErr ? (
            <div
              role="alert"
              style={{
                padding: '10px 12px',
                borderRadius: '12px',
                border: '2px solid #000',
                background: 'var(--neo-orange)',
                fontSize: '12px',
                fontWeight: 800,
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
              }}
            >
              <AlertTriangle size={16} strokeWidth={2.5} style={{ flexShrink: 0 }} />
              <span>{joinErr}</span>
            </div>
          ) : (
            <NeoCard variant="yellow" padding="12px">
              <div style={{ fontSize: '12px', fontWeight: 700, lineHeight: 1.45 }}>
                Orang tua kamu akan menerima permintaan bergabung ini dan perlu menyetujuinya sebelum akun aktif.
              </div>
            </NeoCard>
          )}
        </div>
        <div className="neo-foot-dock">
          <NeoButton variant="primary" onClick={handleJoinFamily}>
            Ajukan Bergabung
          </NeoButton>
        </div>
      </div>
    );
  }

  // C8 Menunggu Persetujuan
  return (
    <div className="neo-screen">
      <NeoHeader title="Menunggu Persetujuan" subtitle="Menunggu konfirmasi orang tua kamu" backTo="C7" />
      <div className="neo-scroll-body">
        <NeoCard variant="surface" padding="16px" style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <div style={{ display: 'grid', placeItems: 'center' }}>
            <div
              style={{
                width: '64px',
                height: '64px',
                borderRadius: '16px',
                border: 'var(--border-hero)',
                background: 'var(--neo-yellow)',
                display: 'grid',
                placeItems: 'center',
              }}
            >
              <Clock3 size={30} strokeWidth={2.5} />
            </div>
          </div>
          <h2 style={{ margin: 0, fontSize: '18px', fontWeight: 900 }}>Menunggu Persetujuan</h2>
          <p style={{ margin: 0, fontSize: '12.5px', fontWeight: 600, color: 'var(--neo-muted)', lineHeight: 1.45 }}>
            Permintaan bergabung sudah dikirim ke <strong>{family.parentName}</strong>. Kamu akan mendapat notifikasi begitu disetujui.
          </p>
          <hr className="neo-divider" />
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '8px',
              textAlign: 'left',
              fontSize: '12.5px',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ fontWeight: 600, color: 'var(--neo-muted)' }}>Keluarga</span>
              <strong>{family.familyName}</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ fontWeight: 600, color: 'var(--neo-muted)' }}>Kode</span>
              <strong>{joinCode || family.familyCode}</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontWeight: 600, color: 'var(--neo-muted)' }}>Status</span>
              <NeoBadge color="yellow">Menunggu</NeoBadge>
            </div>
          </div>
        </NeoCard>
      </div>
      <div className="neo-foot-dock">
        <NeoButton
          variant="primary"
          icon={<RefreshCw size={16} strokeWidth={2.75} />}
          onClick={() => {
            setActiveAnakId('raka');
            showToast(`Permintaan kamu telah disetujui ${family.parentName}!`);
            go('A1');
          }}
        >
          Periksa Status Persetujuan
        </NeoButton>
        <NeoButton variant="secondary" size="sm" onClick={() => go('C2')}>
          Kembali ke Masuk
        </NeoButton>
      </div>
    </div>
  );
};
