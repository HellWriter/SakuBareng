import React from 'react';
import { Delete, Fingerprint, Lock, ShieldCheck, X } from 'lucide-react';
import { NeoButton } from './NeoButton';
import { formatRp } from '../../state/mockData';
import { PendingAuthChallenge } from '../../types/sakubareng';

interface AuthVerificationModalProps {
  pendingAuth: PendingAuthChallenge;
  authMode: 'biometric' | 'pin';
  setAuthMode: (mode: 'biometric' | 'pin') => void;
  bioScanning: boolean;
  pinInput: string;
  pinError: string | null;
  onTriggerBiometric: () => void;
  onPinDigit: (digit: string) => void;
  onPinBackspace: () => void;
  onResetPin: () => void;
  onCancel: () => void;
}

export const AuthVerificationModal: React.FC<AuthVerificationModalProps> = ({
  pendingAuth,
  authMode,
  setAuthMode,
  bioScanning,
  pinInput,
  pinError,
  onTriggerBiometric,
  onPinDigit,
  onPinBackspace,
  onResetPin,
  onCancel,
}) => {
  return (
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
            onClick={onCancel}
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
              onClick={onTriggerBiometric}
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
              onClick={onTriggerBiometric}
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
                  onResetPin();
                  setAuthMode('pin');
                }}
              >
                Gunakan PIN
              </NeoButton>
              <NeoButton
                variant="danger"
                size="sm"
                disabled={bioScanning}
                onClick={onCancel}
              >
                Batal
              </NeoButton>
            </div>
          </div>
        ) : (
          <>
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

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '8px' }}>
              {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => onPinDigit(d)}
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
                onClick={onResetPin}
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
                onClick={() => onPinDigit('0')}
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
                onClick={onPinBackspace}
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
                  onResetPin();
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
  );
};
