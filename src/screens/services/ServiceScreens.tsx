import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  Check,
  Gift,
  Heart,
  Receipt,
  Send,
  Smartphone,
  Sparkles,
  Users,
} from 'lucide-react';
import {
  BrandLogo,
  NeoBadge,
  NeoButton,
  NeoCard,
  NeoCurrencyInput,
  NeoHeader,
  NeoInput,
  NeoQuickChips,
  NeoTextarea,
} from '../../components/neo';
import { useApp } from '../../state/AppContext';
import { formatRb, formatRp } from '../../state/mockData';
import { ChildId } from '../../types/sakubareng';

interface SplitParticipant {
  id: string;
  name: string;
  tag: string;
  isSelf?: boolean;
  selected: boolean;
  customShare: number;
}

const PREFIX_OPERATOR_MAP: { prefixes: string[]; operator: string }[] = [
  { prefixes: ['0811', '0812', '0813', '0821', '0822', '0823', '0852', '0853'], operator: 'Telkomsel' },
  { prefixes: ['0814', '0815', '0816', '0855', '0856', '0857', '0858'], operator: 'Indosat' },
  { prefixes: ['0817', '0818', '0819', '0859', '0877', '0878'], operator: 'XL' },
  { prefixes: ['0895', '0896', '0897', '0898', '0899'], operator: 'Tri' },
  { prefixes: ['0881', '0882', '0883', '0884', '0885', '0886', '0887', '0888', '0889'], operator: 'Smartfren' },
];

export const ServiceScreens: React.FC = () => {
  const {
    screen,
    showToast,
    family,
    childrenMap,
    activeAnakId,
    selectedChildId,
    serviceActorRole,
    validateOutflow,
    payBill,
    buyPulsa,
    createSplitBill,
    sendGift,
    transferEwallet,
  } = useApp();

  const isOrtu = serviceActorRole === 'ortu';
  const child = childrenMap[isOrtu ? selectedChildId : activeAnakId];
  const backTarget = isOrtu ? 'B1' : 'A1';
  const availableBalance = isOrtu ? family.parentBalance : child.saldo;
  const remainingDaily = Math.max(0, child.limits.daily - child.spentToday);

  const validateServiceSpend = (amount: number): string | null => {
    if (isOrtu) {
      if (!Number.isFinite(amount) || amount < 1000) return 'Minimal transaksi Rp 1.000';
      if (amount > family.parentBalance) {
        return `Saldo Utama Anda tidak mencukupi (${formatRp(family.parentBalance)}).`;
      }
      return null;
    }
    return validateOutflow(amount, activeAnakId);
  };

  // S1: Bayar Tagihan state
  const [billerName, setBillerName] = useState('Listrik PLN');
  const [customerId, setCustomerId] = useState('521004882910');
  const [billOwner, setBillOwner] = useState('Sari Wulandari');
  const [billAmount, setBillAmount] = useState(145000);
  const [billChecked, setBillChecked] = useState(true);

  const billPresets: Record<string, { id: string; owner: string; amount: number }> = {
    'Listrik PLN': { id: '521004882910', owner: 'Sari Wulandari', amount: 145000 },
    'Air PDAM': { id: '340200881244', owner: 'Sari Wulandari', amount: 68000 },
    'Internet / Wi-Fi': { id: '141099200451', owner: 'Keluarga Sari Home', amount: 275000 },
    'Tagihan Kampus': { id: '202604110088', owner: 'Raka Pratama', amount: 185000 },
  };

  // S2: Beli Pulsa & Paket Data state
  const [pulsaPhone, setPulsaPhone] = useState('081234567890');
  const [pulsaOp, setPulsaOp] = useState('Telkomsel');
  const [pulsaMode, setPulsaMode] = useState<'pulsa' | 'data'>('pulsa');
  const [pulsaIdx, setPulsaIdx] = useState(1);

  const pulsaCatalog = useMemo(
    () =>
      pulsaMode === 'pulsa'
        ? [
            { label: 'Pulsa Rp 15.000', sub: 'Masa aktif +15 hari', price: 16500 },
            { label: 'Pulsa Rp 25.000', sub: 'Masa aktif +30 hari', price: 26500 },
            { label: 'Pulsa Rp 50.000', sub: 'Masa aktif +45 hari', price: 51500 },
            { label: 'Pulsa Rp 100.000', sub: 'Masa aktif +60 hari', price: 101500 },
          ]
        : [
            { label: 'Paket 5 GB / 7 Hari', sub: 'Kuota utama 24 jam', price: 24000 },
            { label: 'Paket 12 GB / 30 Hari', sub: 'Semua jaringan + kampus', price: 48000 },
            { label: 'Paket 25 GB / 30 Hari', sub: 'Streaming & belajar', price: 78000 },
            { label: 'Paket 45 GB / 30 Hari', sub: 'Full 5G keluarga', price: 118000 },
          ],
    [pulsaMode]
  );

  // S3: Split Bill state
  const [splitTitle, setSplitTitle] = useState('Makan Siang Bareng');
  const [splitTotal, setSplitTotal] = useState(90000);
  const [splitMode, setSplitMode] = useState<'equal' | 'custom'>('equal');
  const [splitMembers, setSplitMembers] = useState<SplitParticipant[]>([
    { id: 'self', name: isOrtu ? family.parentName : child.name, tag: isOrtu ? 'Anda' : 'Kamu', isSelf: true, selected: true, customShare: 30000 },
    { id: 'raka-or-ortu', name: isOrtu ? childrenMap.raka.name : family.parentName, tag: isOrtu ? 'Mahasiswa' : 'Orang Tua', selected: true, customShare: 30000 },
    { id: 'nayla', name: isOrtu ? childrenMap.nayla.name : activeAnakId === 'nayla' ? childrenMap.raka.name : childrenMap.nayla.name, tag: 'Keluarga', selected: true, customShare: 30000 },
    { id: 'dina', name: 'Dina', tag: 'Teman', selected: false, customShare: 25000 },
    { id: 'bima', name: 'Bima', tag: 'Teman', selected: false, customShare: 25000 },
  ]);

  // S4: Gift / Hadiah state
  const giftRecipients = useMemo(() => {
    if (isOrtu) {
      return [
        { key: 'raka', label: childrenMap.raka.name, role: childrenMap.raka.level, childId: 'raka' as ChildId | null },
        { key: 'nayla', label: childrenMap.nayla.name, role: childrenMap.nayla.level, childId: 'nayla' as ChildId | null },
      ];
    }
    const sibling: ChildId = activeAnakId === 'raka' ? 'nayla' : 'raka';
    return [
      { key: sibling, label: childrenMap[sibling].name, role: childrenMap[sibling].level, childId: sibling as ChildId | null },
      { key: 'ortu', label: family.parentName, role: 'Orang Tua', childId: null as ChildId | null },
    ];
  }, [isOrtu, childrenMap, activeAnakId, family.parentName]);

  const [giftTargetKey, setGiftTargetKey] = useState(giftRecipients[0].key);
  const [giftAmount, setGiftAmount] = useState(50000);
  const [giftTheme, setGiftTheme] = useState('Kejutan Keluarga');
  const [giftMessage, setGiftMessage] = useState('Buat jajan & semangat aktivitas hari ini!');

  useEffect(() => {
    setGiftTargetKey(giftRecipients[0].key);
  }, [giftRecipients]);

  useEffect(() => {
    setSplitMembers([
      { id: 'self', name: isOrtu ? family.parentName : child.name, tag: isOrtu ? 'Anda' : 'Kamu', isSelf: true, selected: true, customShare: 30000 },
      { id: 'raka-or-ortu', name: isOrtu ? childrenMap.raka.name : family.parentName, tag: isOrtu ? 'Mahasiswa' : 'Orang Tua', selected: true, customShare: 30000 },
      { id: 'nayla', name: isOrtu ? childrenMap.nayla.name : activeAnakId === 'nayla' ? childrenMap.raka.name : childrenMap.nayla.name, tag: 'Keluarga', selected: true, customShare: 30000 },
      { id: 'dina', name: 'Dina', tag: 'Teman', selected: false, customShare: 25000 },
      { id: 'bima', name: 'Bima', tag: 'Teman', selected: false, customShare: 25000 },
    ]);
  }, [isOrtu, family.parentName, child.name, activeAnakId, childrenMap]);

  // S5: Transfer E-Wallet state
  const [ewProvider, setEwProvider] = useState('GoPay');
  const [ewPhone, setEwPhone] = useState('081234567890');
  const [ewHolder, setEwHolder] = useState('Raka Pratama');
  const [ewVerified, setEwVerified] = useState(true);
  const [ewAmount, setEwAmount] = useState(50000);

  if (screen === 'S1') {
    const BILL_ADMIN = 2500;
    const cleanId = customerId.replace(/\s+/g, '');
    const idErr = cleanId.length < 6 ? 'Masukkan ID pelanggan minimal 6 digit.' : null;
    const spendErr = validateServiceSpend(billAmount + BILL_ADMIN);
    const errMsg = idErr || spendErr;

    const handleCheckBill = () => {
      if (cleanId.length < 6) {
        setBillChecked(false);
        showToast('Nomor pelanggan minimal 6 digit.');
        return;
      }
      const p = billPresets[billerName];
      if (p) setBillOwner(p.owner);
      setBillChecked(true);
      showToast(`Tagihan ${billerName} atas nama ${p?.owner || billOwner} ditemukan.`);
    };

    return (
      <div className="neo-screen">
        <NeoHeader title="Bayar Tagihan" subtitle="Listrik, air, internet & kampus" backTo={backTarget} />
        <div className="neo-scroll-body">
          <NeoCard variant="surface" padding="16px" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <BrandLogo name={billerName} size="sm" />
                <strong style={{ fontSize: '13.5px', fontWeight: 900 }}>Jenis Tagihan</strong>
              </div>
              {billChecked && <NeoBadge color="lime">Tagihan siap</NeoBadge>}
            </div>

            <NeoQuickChips
              compact
              ariaLabel="Pilih jenis tagihan"
              options={['Listrik PLN', 'Air PDAM', 'Internet / Wi-Fi', 'Tagihan Kampus'].map((b) => ({
                label: b,
                value: b,
                icon: <BrandLogo name={b} size="sm" />,
              }))}
              selected={billerName}
              onSelect={(b) => {
                setBillerName(b);
                const p = billPresets[b];
                if (p) {
                  setCustomerId(p.id);
                  setBillOwner(p.owner);
                  setBillAmount(p.amount);
                  setBillChecked(true);
                }
              }}
            />

            <NeoInput
              label="Nomor Pelanggan / ID"
              inputMode="numeric"
              rightHint="Cek Tagihan"
              onRightAction={handleCheckBill}
              value={customerId}
              onChange={(e) => {
                setCustomerId(e.target.value.replace(/\D/g, '').slice(0, 16));
                setBillChecked(false);
              }}
            />
          </NeoCard>

          <NeoCurrencyInput
            label="Nominal Tagihan"
            rightTag={`Saldo ${formatRb(availableBalance)}`}
            value={billAmount}
            onChange={setBillAmount}
            accentBg={errMsg ? '#FFE4D9' : 'var(--neo-surface)'}
          />

          <NeoCard variant="surface" padding="14px 16px" style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <strong style={{ fontSize: '13px', fontWeight: 900 }}>Konfirmasi Tagihan</strong>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12.5px' }}>
              <span style={{ color: 'var(--neo-muted)', fontWeight: 600 }}>Nama Pelanggan</span>
              <strong>{billOwner}</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12.5px' }}>
              <span style={{ color: 'var(--neo-muted)', fontWeight: 600 }}>Biaya Admin</span>
              <strong className="tabular-nums">{formatRp(BILL_ADMIN)}</strong>
            </div>
            <hr className="neo-divider" />
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13.5px' }}>
              <strong>Total Pembayaran</strong>
              <strong className="tabular-nums">{formatRp(billAmount + BILL_ADMIN)}</strong>
            </div>
            {!isOrtu && (
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11.5px', color: 'var(--neo-muted)' }}>
                <span>Sisa limit harian kamu</span>
                <strong className="tabular-nums">{formatRp(remainingDaily)}</strong>
              </div>
            )}
          </NeoCard>

          {errMsg && (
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
              <span>{errMsg}</span>
            </div>
          )}
        </div>
        <div className="neo-foot-dock">
          <NeoButton
            variant="primary"
            disabled={Boolean(errMsg)}
            icon={<Receipt size={17} strokeWidth={2.5} />}
            onClick={() => payBill(serviceActorRole, billerName, cleanId, billAmount, BILL_ADMIN)}
          >
            Bayar Tagihan • {formatRp(billAmount + BILL_ADMIN)}
          </NeoButton>
        </div>
      </div>
    );
  }

  if (screen === 'S2') {
    const selectedPkg = pulsaCatalog[Math.min(pulsaIdx, pulsaCatalog.length - 1)];
    const cleanPhone = pulsaPhone.replace(/\D/g, '');
    const phoneErr = cleanPhone.length < 10 ? 'Nomor ponsel minimal 10 digit.' : null;
    const spendErr = validateServiceSpend(selectedPkg.price);
    const errMsg = phoneErr || spendErr;

    const handlePhoneChange = (rawVal: string) => {
      const digits = rawVal.replace(/\D/g, '').slice(0, 14);
      setPulsaPhone(digits);
      if (digits.length >= 4) {
        const p4 = digits.slice(0, 4);
        const match = PREFIX_OPERATOR_MAP.find((item) => item.prefixes.includes(p4));
        if (match) setPulsaOp(match.operator);
      }
    };

    return (
      <div className="neo-screen">
        <NeoHeader title="Beli Pulsa & Data" subtitle="Pengisian instan semua operator" backTo={backTarget} />
        <div className="neo-scroll-body">
          <NeoCard variant="surface" padding="16px" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <BrandLogo name={pulsaOp} size="sm" />
                <strong style={{ fontSize: '13.5px', fontWeight: 900 }}>Nomor & Operator</strong>
              </div>
              <NeoBadge color="mint">{pulsaOp}</NeoBadge>
            </div>

            <NeoInput
              label="Nomor Ponsel"
              inputMode="numeric"
              placeholder="Contoh: 081234567890"
              value={pulsaPhone}
              onChange={(e) => handlePhoneChange(e.target.value)}
            />

            <NeoQuickChips
              compact
              ariaLabel="Pilih operator seluler"
              options={['Telkomsel', 'Indosat', 'XL', 'Tri', 'Smartfren'].map((op) => ({
                label: op,
                value: op,
                icon: <BrandLogo name={op} size="sm" />,
              }))}
              selected={pulsaOp}
              onSelect={setPulsaOp}
            />
          </NeoCard>

          <div
            role="group"
            aria-label="Jenis produk pulsa atau paket data"
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '4px',
              padding: '4px',
              borderRadius: '14px',
              border: 'var(--border-ctl)',
              background: 'var(--neo-surface)',
            }}
          >
            {[
              { key: 'pulsa' as const, label: 'Pulsa Reguler' },
              { key: 'data' as const, label: 'Paket Data' },
            ].map((tab) => {
              const active = pulsaMode === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  aria-pressed={active}
                  onClick={() => {
                    setPulsaMode(tab.key);
                    setPulsaIdx(0);
                  }}
                  className="neo-pressable"
                  style={{
                    minHeight: '44px',
                    padding: '0 8px',
                    borderRadius: '10px',
                    border: active ? '2px solid #000' : '2px solid transparent',
                    background: active ? 'var(--neo-lime)' : 'transparent',
                    fontSize: '12.5px',
                    fontWeight: 900,
                    display: 'grid',
                    placeItems: 'center',
                    textAlign: 'center',
                  }}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '10px', alignItems: 'stretch' }}>
            {pulsaCatalog.map((item, idx) => {
              const active = idx === pulsaIdx;
              return (
                <NeoCard
                  key={item.label}
                  variant={active ? 'lime' : 'surface'}
                  padding="12px"
                  onClick={() => setPulsaIdx(idx)}
                  style={{ display: 'flex', flexDirection: 'column', gap: '4px', justifyContent: 'space-between', height: '100%', minWidth: 0 }}
                >
                  <strong style={{ fontSize: '13px', fontWeight: 900 }}>{item.label}</strong>
                  <span style={{ fontSize: '11px', fontWeight: 600, color: 'var(--neo-muted)' }}>{item.sub}</span>
                  <strong className="tabular-nums" style={{ fontSize: '13.5px', fontWeight: 900, marginTop: '4px' }}>
                    {formatRp(item.price)}
                  </strong>
                </NeoCard>
              );
            })}
          </div>

          {errMsg && (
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
              <span>{errMsg}</span>
            </div>
          )}
        </div>
        <div className="neo-foot-dock">
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', fontWeight: 700 }}>
            <span>Saldo tersedia</span>
            <strong className="tabular-nums">{formatRp(availableBalance)}</strong>
          </div>
          <NeoButton
            variant="primary"
            disabled={Boolean(errMsg)}
            icon={<Smartphone size={17} strokeWidth={2.5} />}
            onClick={() => buyPulsa(serviceActorRole, pulsaOp, cleanPhone, selectedPkg.label, selectedPkg.price)}
          >
            Beli Sekarang • {formatRp(selectedPkg.price)}
          </NeoButton>
        </div>
      </div>
    );
  }

  if (screen === 'S3') {
    const selectedList = splitMembers.filter((m) => m.selected);
    const count = Math.max(1, selectedList.length);
    const evenBase = Math.floor(splitTotal / count);
    const evenRem = splitTotal - evenBase * count;

    const computedParticipants = selectedList.map((m, idx) => ({
      name: m.name,
      isSelf: m.isSelf,
      share: splitMode === 'equal' ? evenBase + (idx === 0 ? evenRem : 0) : m.customShare,
    }));
    const allocatedTotal = computedParticipants.reduce((acc, p) => acc + p.share, 0);
    const diff = splitTotal - allocatedTotal;
    const selfShare = computedParticipants.find((p) => p.isSelf)?.share || 0;

    const splitErr =
      splitTitle.trim().length < 2
        ? 'Masukkan nama tagihan patungan.'
        : selectedList.length < 2
          ? 'Pilih minimal 2 peserta patungan.'
          : splitTotal < 2000
            ? 'Total tagihan minimal Rp 2.000.'
            : diff !== 0
              ? `Selisih pembagian ${diff > 0 ? '+' : ''}${formatRp(diff)} harus Rp 0.`
              : validateServiceSpend(selfShare);

    return (
      <div className="neo-screen">
        <NeoHeader title="Split Bill" subtitle="Patungan tagihan bareng keluarga & teman" backTo={backTarget} />
        <div className="neo-scroll-body">
          <NeoInput label="Judul Patungan" value={splitTitle} onChange={(e) => setSplitTitle(e.target.value)} />
          <NeoCurrencyInput
            label="Total Tagihan Bersama"
            rightTag={`${selectedList.length} peserta`}
            value={splitTotal}
            onChange={setSplitTotal}
            accentBg={splitErr ? '#FFE4D9' : 'var(--neo-surface)'}
          />

          <div
            role="group"
            aria-label="Mode pembagian tagihan"
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '4px',
              padding: '4px',
              borderRadius: '14px',
              border: 'var(--border-ctl)',
              background: 'var(--neo-surface)',
            }}
          >
            {[
              { key: 'equal' as const, label: 'Bagi Rata' },
              { key: 'custom' as const, label: 'Atur Sendiri' },
            ].map((tab) => {
              const active = splitMode === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSplitMode(tab.key)}
                  className="neo-pressable"
                  style={{
                    minHeight: '44px',
                    padding: '0 8px',
                    borderRadius: '10px',
                    border: active ? '2px solid #000' : '2px solid transparent',
                    background: active ? 'var(--neo-mint)' : 'transparent',
                    fontSize: '12.5px',
                    fontWeight: 900,
                    display: 'grid',
                    placeItems: 'center',
                    textAlign: 'center',
                  }}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <NeoCard variant="surface" padding="14px 16px" style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <strong style={{ fontSize: '13.5px', fontWeight: 900 }}>Peserta Patungan</strong>
            {splitMembers.map((m) => {
              const displayShare =
                computedParticipants.find((p) => p.name === m.name)?.share ?? m.customShare;
              return (
                <div
                  key={m.id}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '10px',
                    padding: '8px 10px',
                    borderRadius: '12px',
                    border: '2px solid #000',
                    background: m.selected ? (m.isSelf ? 'var(--neo-lime)' : 'var(--neo-canvas)') : 'var(--neo-grey)',
                  }}
                >
                  <button
                    type="button"
                    disabled={m.isSelf}
                    onClick={() =>
                      setSplitMembers((prev) =>
                        prev.map((item) => (item.id === m.id ? { ...item, selected: !item.selected } : item))
                      )
                    }
                    className={m.isSelf ? undefined : 'neo-pressable'}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      flex: 1,
                      minWidth: 0,
                      textAlign: 'left',
                      minHeight: '36px',
                      cursor: m.isSelf ? 'default' : 'pointer',
                    }}
                  >
                    <span
                      style={{
                        width: '24px',
                        height: '24px',
                        borderRadius: '6px',
                        border: '2px solid #000',
                        background: m.selected ? '#000' : '#FFF',
                        color: '#FFF',
                        display: 'grid',
                        placeItems: 'center',
                        flexShrink: 0,
                      }}
                    >
                      {m.selected && <Check size={14} strokeWidth={3} />}
                    </span>
                    <div style={{ minWidth: 0 }}>
                      <strong className="truncate" style={{ display: 'block', fontSize: '13px' }}>
                        {m.name}
                      </strong>
                      <span style={{ fontSize: '11px', fontWeight: 600, color: 'var(--neo-muted)' }}>{m.tag}</span>
                    </div>
                  </button>

                  {m.selected &&
                    (splitMode === 'equal' ? (
                      <strong className="tabular-nums" style={{ fontSize: '13px', fontWeight: 900, flexShrink: 0 }}>
                        {formatRp(displayShare)}
                      </strong>
                    ) : (
                      <input
                        type="text"
                        inputMode="numeric"
                        aria-label={`Nominal patungan ${m.name}`}
                        value={m.customShare}
                        onChange={(e) => {
                          const val = parseInt(e.target.value.replace(/\D/g, '') || '0', 10);
                          setSplitMembers((prev) =>
                            prev.map((item) => (item.id === m.id ? { ...item, customShare: val } : item))
                          );
                        }}
                        className="tabular-nums"
                        style={{
                          width: '104px',
                          height: '38px',
                          padding: '0 8px',
                          borderRadius: '8px',
                          border: '2px solid #000',
                          background: '#FFF',
                          fontSize: '12.5px',
                          fontWeight: 800,
                          textAlign: 'right',
                        }}
                      />
                    ))}
                </div>
              );
            })}
          </NeoCard>

          {splitErr && (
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
              <span>{splitErr}</span>
            </div>
          )}
        </div>
        <div className="neo-foot-dock">
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', fontWeight: 700 }}>
            <span>{isOrtu ? 'Porsi Anda' : 'Porsi kamu'}</span>
            <strong className="tabular-nums">{formatRp(selfShare)}</strong>
          </div>
          <NeoButton
            variant="primary"
            disabled={Boolean(splitErr)}
            icon={<Users size={17} strokeWidth={2.5} />}
            onClick={() => createSplitBill(serviceActorRole, splitTitle, splitTotal, computedParticipants)}
          >
            Bayar Porsi & Kirim Tagihan
          </NeoButton>
        </div>
      </div>
    );
  }

  if (screen === 'S4') {
    const selectedTarget =
      giftRecipients.find((r) => r.key === giftTargetKey) || giftRecipients[0];
    const themeAccents: Record<string, 'yellow' | 'mint' | 'magenta' | 'lime'> = {
      'Kejutan Keluarga': 'magenta',
      'Ulang Tahun': 'yellow',
      'Apresiasi Prestasi': 'lime',
      'Semangat Belajar': 'mint',
    };
    const giftErr =
      giftAmount < 5000 ? 'Minimal hadiah Rp 5.000.' : validateServiceSpend(giftAmount);

    return (
      <div className="neo-screen">
        <NeoHeader title="Kirim Gift / Hadiah" subtitle="Kirim saldo spesial dengan kartu ucapan" backTo={backTarget} />
        <div className="neo-scroll-body">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
            {giftRecipients.map((r) => {
              const active = r.key === selectedTarget.key;
              return (
                <NeoCard
                  key={r.key}
                  variant={active ? 'lime' : 'surface'}
                  padding="12px"
                  onClick={() => setGiftTargetKey(r.key)}
                  style={{ display: 'flex', alignItems: 'center', gap: '10px' }}
                >
                  <span
                    style={{
                      width: '36px',
                      height: '36px',
                      borderRadius: '10px',
                      border: '2px solid #000',
                      background: active ? '#000' : 'var(--neo-magenta)',
                      color: active ? '#FFF' : '#000',
                      display: 'grid',
                      placeItems: 'center',
                      fontWeight: 900,
                      flexShrink: 0,
                    }}
                  >
                    {r.label[0]}
                  </span>
                  <div style={{ minWidth: 0 }}>
                    <strong className="truncate" style={{ display: 'block', fontSize: '13px' }}>
                      {r.label}
                    </strong>
                    <span style={{ fontSize: '11px', fontWeight: 600, color: 'var(--neo-muted)' }}>{r.role}</span>
                  </div>
                </NeoCard>
              );
            })}
          </div>

          <NeoCurrencyInput
            label="Nominal Hadiah"
            rightTag={`Saldo ${formatRb(availableBalance)}`}
            value={giftAmount}
            onChange={setGiftAmount}
            accentBg={giftErr ? '#FFE4D9' : 'var(--neo-surface)'}
          />
          <NeoQuickChips
            compact
            ariaLabel="Pilihan cepat nominal hadiah"
            options={[
              { label: 'Rp 25rb', value: 25000 },
              { label: 'Rp 50rb', value: 50000 },
              { label: 'Rp 100rb', value: 100000 },
              { label: 'Rp 250rb', value: 250000 },
            ]}
            selected={giftAmount}
            onSelect={setGiftAmount}
          />

          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <span style={{ fontSize: '12px', fontWeight: 700 }}>Tema Kartu Ucapan</span>
            <NeoQuickChips
              compact
              ariaLabel="Pilih tema kartu hadiah"
              options={[
                { label: 'Kejutan Keluarga', value: 'Kejutan Keluarga' },
                { label: 'Ulang Tahun', value: 'Ulang Tahun' },
                { label: 'Apresiasi Prestasi', value: 'Apresiasi Prestasi' },
                { label: 'Semangat Belajar', value: 'Semangat Belajar' },
              ]}
              selected={giftTheme}
              onSelect={setGiftTheme}
            />
          </div>

          <NeoTextarea
            label="Pesan Kartu Ucapan"
            placeholder="Tulis ucapan hangat..."
            value={giftMessage}
            onChange={(e) => setGiftMessage(e.target.value)}
          />

          {/* Live Gift Card Preview */}
          <NeoCard variant={themeAccents[giftTheme] || 'magenta'} padding="16px" style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '12px', fontWeight: 900 }}>
                <Sparkles size={15} strokeWidth={2.75} />
                <span>{giftTheme}</span>
              </span>
              <Heart size={16} strokeWidth={2.75} />
            </div>
            <strong className="tabular-nums" style={{ fontSize: '20px', fontWeight: 900 }}>
              {formatRp(giftAmount)}
            </strong>
            <div style={{ fontSize: '12.5px', fontWeight: 700, lineHeight: 1.4 }}>
              Untuk {selectedTarget.label}: &ldquo;{giftMessage.trim() || 'Semoga hari ini menyenangkan!'}&rdquo;
            </div>
          </NeoCard>

          {giftErr && (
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
              <span>{giftErr}</span>
            </div>
          )}
        </div>
        <div className="neo-foot-dock">
          <NeoButton
            variant="primary"
            disabled={Boolean(giftErr)}
            icon={<Gift size={17} strokeWidth={2.5} />}
            onClick={() =>
              sendGift(serviceActorRole, selectedTarget.label, selectedTarget.childId, giftAmount, giftTheme, giftMessage)
            }
          >
            Kirim Hadiah {formatRp(giftAmount)} ke {selectedTarget.label}
          </NeoButton>
        </div>
      </div>
    );
  }

  // S5: Transfer E-Wallet
  const EW_FEE = 1000;
  const cleanEwPhone = ewPhone.replace(/\D/g, '');
  const ewInputErr = cleanEwPhone.length < 10 ? 'Masukkan nomor HP akun minimal 10 digit.' : null;
  const ewSpendErr = validateServiceSpend(ewAmount + EW_FEE);
  const ewErr = ewInputErr || ewSpendErr;

  return (
    <div className="neo-screen">
      <NeoHeader title="Transfer E-Wallet" subtitle="Top-up dompet digital instan" backTo={backTarget} />
      <div className="neo-scroll-body">
        <NeoCard variant="surface" padding="16px" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <BrandLogo name={ewProvider} size="sm" />
              <strong style={{ fontSize: '13.5px', fontWeight: 900 }}>Dompet Digital Tujuan</strong>
            </div>
            {ewVerified && <NeoBadge color="lime">Akun terverifikasi</NeoBadge>}
          </div>

          <NeoQuickChips
            compact
            ariaLabel="Pilih penyedia e-wallet"
            options={['GoPay', 'OVO', 'DANA', 'ShopeePay'].map((p) => ({
              label: p,
              value: p,
              icon: <BrandLogo name={p} size="sm" />,
            }))}
            selected={ewProvider}
            onSelect={(p) => {
              setEwProvider(p);
              setEwVerified(cleanEwPhone.length >= 10);
            }}
          />

          <NeoInput
            label={`Nomor HP ${ewProvider}`}
            inputMode="numeric"
            rightHint="Cek Akun"
            onRightAction={() => {
              if (cleanEwPhone.length < 10) {
                setEwVerified(false);
                showToast('Nomor HP minimal 10 digit.');
                return;
              }
              setEwVerified(true);
              showToast(`Akun ${ewProvider} (${ewHolder || cleanEwPhone}) ditemukan.`);
            }}
            value={ewPhone}
            onChange={(e) => {
              setEwPhone(e.target.value.replace(/\D/g, '').slice(0, 14));
              setEwVerified(false);
            }}
          />

          <NeoInput
            label="Nama Pemilik Akun"
            value={ewHolder}
            onChange={(e) => setEwHolder(e.target.value)}
          />
        </NeoCard>

        <NeoCurrencyInput
          label="Nominal Transfer"
          rightTag={`Saldo ${formatRb(availableBalance)}`}
          value={ewAmount}
          onChange={setEwAmount}
          accentBg={ewErr ? '#FFE4D9' : 'var(--neo-surface)'}
        />
        <NeoQuickChips
          compact
          ariaLabel="Pilihan cepat nominal e-wallet"
          options={[
            { label: 'Rp 25rb', value: 25000 },
            { label: 'Rp 50rb', value: 50000 },
            { label: 'Rp 100rb', value: 100000 },
            { label: 'Rp 200rb', value: 200000 },
          ]}
          selected={ewAmount}
          onSelect={setEwAmount}
        />

        <NeoCard variant="grey" padding="12px 16px" style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12.5px' }}>
            <span style={{ fontWeight: 600 }}>Biaya Admin</span>
            <strong className="tabular-nums">{formatRp(EW_FEE)}</strong>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}>
            <strong>Total Debet</strong>
            <strong className="tabular-nums">{formatRp(ewAmount + EW_FEE)}</strong>
          </div>
          {!isOrtu && (
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11.5px', color: 'var(--neo-muted)' }}>
              <span>Sisa limit hari ini</span>
              <strong className="tabular-nums">{formatRp(remainingDaily)}</strong>
            </div>
          )}
        </NeoCard>

        {ewErr && (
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
            <span>{ewErr}</span>
          </div>
        )}
      </div>
      <div className="neo-foot-dock">
        <NeoButton
          variant="primary"
          disabled={Boolean(ewErr)}
          icon={<Send size={17} strokeWidth={2.5} />}
          onClick={() => transferEwallet(serviceActorRole, ewProvider, cleanEwPhone, ewHolder, ewAmount)}
        >
          Transfer ke {ewProvider} • {formatRp(ewAmount)}
        </NeoButton>
      </div>
    </div>
  );
};
