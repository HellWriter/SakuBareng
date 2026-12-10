import React, { useState } from 'react';
import { AlertTriangle, Check, Eye, EyeOff, KeyRound } from 'lucide-react';
import { NeoButton } from './NeoButton';
import { NeoCard } from './NeoCard';
import { NeoHeader } from './NeoHeader';
import { NeoInput } from './NeoInput';
import { ChildProfile, UserRole } from '../../types/sakubareng';

type AvatarColor = ChildProfile['avatarColor'];

const AVATAR_COLOR_OPTIONS: { label: string; value: AvatarColor; css: string }[] = [
  { label: 'Violet', value: 'violet', css: 'var(--neo-violet)' },
  { label: 'Mint', value: 'mint', css: 'var(--neo-mint)' },
  { label: 'Lime', value: 'lime', css: 'var(--neo-lime)' },
  { label: 'Yellow', value: 'yellow', css: 'var(--neo-yellow)' },
  { label: 'Magenta', value: 'magenta', css: 'var(--neo-magenta)' },
];

const AVATAR_ICON_OPTIONS: { label: string; value: string }[] = [
  { label: 'Inisial', value: '' },
  { label: '👩‍💼', value: '👩‍💼' },
  { label: '🧑‍🎓', value: '🧑‍🎓' },
  { label: '⭐', value: '⭐' },
  { label: '💼', value: '💼' },
];

interface NeoEditProfileViewProps {
  role: UserRole;
  initialName: string;
  initialLevel?: string;
  initialEmail: string;
  initialPhone: string;
  initialColor: AvatarColor;
  initialEmoji: string;
  onBack: () => void;
  onSave: (data: {
    name: string;
    level?: string;
    email: string;
    phone: string;
    avatarColor: AvatarColor;
    avatarEmoji: string;
  }) => void;
}

export const NeoEditProfileView: React.FC<NeoEditProfileViewProps> = ({
  role,
  initialName,
  initialLevel,
  initialEmail,
  initialPhone,
  initialColor,
  initialEmoji,
  onBack,
  onSave,
}) => {
  const [name, setName] = useState(initialName);
  const [level, setLevel] = useState(initialLevel || '');
  const [email, setEmail] = useState(initialEmail);
  const [phone, setPhone] = useState(initialPhone);
  const [avatarColor, setAvatarColor] = useState<AvatarColor>(initialColor);
  const [avatarEmoji, setAvatarEmoji] = useState(initialEmoji);
  const [error, setError] = useState<string | null>(null);

  const isOrtu = role === 'ortu';
  const fallbackInitial = isOrtu
    ? (name.replace(/^Ibu\s+|^Bapak\s+/i, '')[0] || 'S').toUpperCase()
    : (name.trim()[0] || 'A').toUpperCase();

  const handleSave = () => {
    if (name.trim().length < 2) {
      setError('Nama minimal 2 karakter.');
      return;
    }
    if (!email.includes('@') || email.trim().length < 5) {
      setError('Masukkan alamat email yang valid.');
      return;
    }
    if (phone.replace(/\D/g, '').length < 9) {
      setError('Masukkan nomor HP minimal 9 digit.');
      return;
    }
    setError(null);
    onSave({
      name: name.trim(),
      level: initialLevel !== undefined ? level.trim() || initialLevel : undefined,
      email: email.trim(),
      phone: phone.trim(),
      avatarColor,
      avatarEmoji,
    });
  };

  return (
    <div className="neo-screen">
      <NeoHeader
        title="Edit Profil"
        subtitle={isOrtu ? 'Perbarui data profil Anda' : 'Perbarui data profil kamu'}
        onBack={onBack}
      />
      <div className="neo-scroll-body">
        <NeoCard
          variant="surface"
          padding="16px"
          style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px' }}
        >
          <div
            style={{
              width: '68px',
              height: '68px',
              borderRadius: '18px',
              border: 'var(--border-hero)',
              background: `var(--neo-${avatarColor})`,
              display: 'grid',
              placeItems: 'center',
              fontSize: '28px',
              fontWeight: 900,
            }}
          >
            {avatarEmoji || fallbackInitial}
          </div>

          <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <span style={{ fontSize: '12px', fontWeight: 700 }}>Warna Avatar</span>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              {AVATAR_COLOR_OPTIONS.map((c) => {
                const active = avatarColor === c.value;
                return (
                  <button
                    key={c.value}
                    type="button"
                    aria-label={`Pilih warna ${c.label}`}
                    aria-pressed={active}
                    onClick={() => setAvatarColor(c.value)}
                    className="neo-pressable"
                    style={{
                      minWidth: '44px',
                      height: '44px',
                      padding: '0 10px',
                      borderRadius: '12px',
                      border: active ? '2.5px solid #000' : '2px solid #000',
                      background: c.css,
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '11.5px',
                      fontWeight: 900,
                    }}
                  >
                    {active ? <Check size={16} strokeWidth={3} /> : c.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <span style={{ fontSize: '12px', fontWeight: 700 }}>Ikon / Foto Profil</span>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              {AVATAR_ICON_OPTIONS.map((ic) => {
                const active = avatarEmoji === ic.value;
                return (
                  <button
                    key={ic.label}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setAvatarEmoji(ic.value)}
                    className="neo-pressable"
                    style={{
                      minWidth: '44px',
                      height: '44px',
                      padding: '0 10px',
                      borderRadius: '12px',
                      border: '2px solid #000',
                      background: active ? 'var(--neo-ink)' : '#FFFFFF',
                      color: active ? '#FFFFFF' : '#000000',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: ic.value ? '18px' : '12px',
                      fontWeight: 800,
                    }}
                  >
                    {ic.label}
                  </button>
                );
              })}
            </div>
          </div>
        </NeoCard>

        <NeoInput
          label={isOrtu ? 'Nama Lengkap / Panggilan' : 'Nama Panggilan'}
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        {initialLevel !== undefined && (
          <NeoInput label="Jenjang / Status" value={level} onChange={(e) => setLevel(e.target.value)} />
        )}
        <NeoInput
          label="Email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <NeoInput
          label="Nomor HP"
          inputMode="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />

        {error && (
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
            <span>{error}</span>
          </div>
        )}
      </div>

      <div className="neo-foot-dock">
        <NeoButton variant="primary" icon={<Check size={17} strokeWidth={3} />} onClick={handleSave}>
          Simpan Profil
        </NeoButton>
      </div>
    </div>
  );
};

interface NeoChangePinViewProps {
  role: UserRole;
  onBack: () => void;
  onSubmitPin: (oldPin: string, newPin: string, confirmPin: string) => { ok: boolean; error?: string };
}

export const NeoChangePinView: React.FC<NeoChangePinViewProps> = ({
  role,
  onBack,
  onSubmitPin,
}) => {
  const [oldPin, setOldPin] = useState('');
  const [newPin, setNewPin] = useState('');
  const [confirmPin, setConfirmPin] = useState('');
  const [showPins, setShowPins] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const isOrtu = role === 'ortu';

  const renderPinField = (
    id: string,
    label: string,
    value: string,
    onChange: (val: string) => void
  ) => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
      <label htmlFor={id} style={{ fontSize: '12px', fontWeight: 700 }}>
        {label}
      </label>
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <input
          id={id}
          type={showPins ? 'text' : 'password'}
          inputMode="numeric"
          maxLength={6}
          placeholder="••••••"
          value={value}
          onChange={(e) => {
            setError(null);
            onChange(e.target.value.replace(/\D/g, '').slice(0, 6));
          }}
          className="tabular-nums"
          style={{
            height: '48px',
            flex: 1,
            padding: '0 12px',
            borderRadius: 'var(--r-input)',
            border: 'var(--border-card)',
            background: 'var(--neo-surface)',
            fontSize: '16px',
            fontWeight: 900,
            letterSpacing: '0.2em',
          }}
        />
        <button
          type="button"
          aria-label={showPins ? 'Sembunyikan angka PIN' : 'Tampilkan angka PIN'}
          onClick={() => setShowPins((prev) => !prev)}
          className="neo-pressable"
          style={{
            width: '48px',
            height: '48px',
            borderRadius: '12px',
            border: 'var(--border-card)',
            background: '#FFFFFF',
            display: 'grid',
            placeItems: 'center',
            flexShrink: 0,
          }}
        >
          {showPins ? <EyeOff size={18} strokeWidth={2.5} /> : <Eye size={18} strokeWidth={2.5} />}
        </button>
      </div>
    </div>
  );

  const handleSavePin = () => {
    const res = onSubmitPin(oldPin, newPin, confirmPin);
    if (!res.ok) {
      setError(res.error || 'Gagal memperbarui PIN.');
      return;
    }
    setError(null);
    onBack();
  };

  return (
    <div className="neo-screen">
      <NeoHeader
        title="Ubah PIN Transaksi"
        subtitle={isOrtu ? 'Perbarui PIN 6 digit Anda' : 'Perbarui PIN 6 digit kamu'}
        onBack={onBack}
      />
      <div className="neo-scroll-body">
        <NeoCard variant="yellow" padding="12px 16px" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <KeyRound size={18} strokeWidth={2.75} style={{ flexShrink: 0 }} />
          <span style={{ fontSize: '12px', fontWeight: 700, lineHeight: 1.4 }}>
            Gunakan 6 digit angka yang mudah diingat namun aman. PIN digunakan saat menyetujui atau mengonfirmasi transaksi.
          </span>
        </NeoCard>

        {renderPinField('pin-old', 'PIN Lama (6 digit)', oldPin, setOldPin)}
        {renderPinField('pin-new', 'PIN Baru (6 digit)', newPin, setNewPin)}
        {renderPinField('pin-confirm', 'Konfirmasi PIN Baru', confirmPin, setConfirmPin)}

        {error && (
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
            <span>{error}</span>
          </div>
        )}
      </div>
      <div className="neo-foot-dock">
        <NeoButton
          variant="primary"
          disabled={oldPin.length !== 6 || newPin.length !== 6 || confirmPin.length !== 6}
          icon={<Check size={17} strokeWidth={3} />}
          onClick={handleSavePin}
        >
          Simpan PIN Baru
        </NeoButton>
      </div>
    </div>
  );
};
