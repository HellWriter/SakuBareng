import React, { useEffect, useState } from 'react';
import {
  Check,
  ChevronRight,
  Clock,
  Copy,
  CreditCard,
  Gift,
  Info,
  KeyRound,
  LogOut,
  Pencil,
  Plus,
  PlusCircle,
  Receipt,
  Send,
  ShieldAlert,
  Smartphone,
  Trash2,
  Users,
  Wallet,
  X,
} from 'lucide-react';
import {
  BrandLogo,
  NeoBadge,
  NeoBottomNav,
  NeoButton,
  NeoCard,
  NeoChangePinView,
  NeoChildSwitcher,
  NeoCurrencyInput,
  NeoEditProfileView,
  NeoHeader,
  NeoInput,
  NeoPieChart,
  NeoProgressBar,
  NeoQuickChips,
  NeoSelect,
  NeoSpendingChartCard,
  NeoSplitBadge,
  NeoStarburst,
  NeoStepper,
  NeoTextarea,
  NeoToggle,
  TIME_RANGE_OPTIONS,
  computeAverageSpending,
  filterOutflowsByRange,
  getPresetDateRange,
  resolveBrandKey,
  summarizeCategories,
} from '../../components/neo';
import { useApp } from '../../state/AppContext';
import { TODAY_ISO, formatRp, getBalanceFontSize } from '../../state/mockData';
import { ChildId, ChildLimits, ParentTopUpCategory, PaymentMethodType, TimeRangePreset, TxCategory } from '../../types/sakubareng';

const TOPUP_METHODS: {
  id: string;
  category: ParentTopUpCategory;
  label: string;
  sub: string;
  fee: number;
  codePrefix: string;
  accent: string;
}[] = [
  { id: 'bca-va', category: 'Transfer Bank / VA', label: 'BCA Virtual Account', sub: 'Otomatis • Gratis admin', fee: 0, codePrefix: '88010812', accent: 'var(--neo-lime)' },
  { id: 'mandiri-va', category: 'Transfer Bank / VA', label: 'Mandiri Virtual Account', sub: 'Otomatis • Gratis admin', fee: 0, codePrefix: '89020812', accent: 'var(--neo-mint)' },
  { id: 'bri-va', category: 'Transfer Bank / VA', label: 'BRI Virtual Account', sub: 'Otomatis • Gratis admin', fee: 0, codePrefix: '77080812', accent: 'var(--neo-yellow)' },
  { id: 'alfamart', category: 'Agen / Minimarket', label: 'Alfamart / Alfamidi', sub: 'Bayar di kasir • Biaya Rp 2.500', fee: 2500, codePrefix: 'SB-ALFA-', accent: 'var(--neo-magenta)' },
  { id: 'indomaret', category: 'Agen / Minimarket', label: 'Indomaret', sub: 'Bayar di kasir • Biaya Rp 2.500', fee: 2500, codePrefix: 'SB-IDM-', accent: 'var(--neo-mint)' },
  { id: 'gopay', category: 'E-Wallet', label: 'GoPay', sub: 'Verifikasi instan • Biaya Rp 1.500', fee: 1500, codePrefix: 'GP-SB-', accent: 'var(--neo-lime)' },
  { id: 'ovo', category: 'E-Wallet', label: 'OVO', sub: 'Verifikasi instan • Biaya Rp 1.500', fee: 1500, codePrefix: 'OVO-SB-', accent: 'var(--neo-violet)' },
  { id: 'dana', category: 'E-Wallet', label: 'DANA', sub: 'Verifikasi instan • Biaya Rp 1.500', fee: 1500, codePrefix: 'DN-SB-', accent: 'var(--neo-yellow)' },
];

export interface OrtuScreensProps {
  initialProfileView?: 'main' | 'edit' | 'pin';
  initialTopUpStage?: 'form' | 'verify' | 'success';
}

export const OrtuScreens: React.FC<OrtuScreensProps> = ({
  initialProfileView = 'main',
  initialTopUpStage = 'form',
}) => {
  const {
    screen,
    go,
    showToast,
    family,
    updateFamily,
    childrenMap,
    selectedChildId,
    setSelectedChildId,
    transactions,
    requests,
    parentTopUps,
    paymentMethods,
    activeTxId,
    setActiveTxId,
    activeRequestId,
    setActiveRequestId,
    lastAction,
    requestApprove,
    rejectRequest,
    sendAllowance,
    topUpParentBalance,
    setDefaultPaymentMethod,
    togglePaymentMethod,
    addParentPaymentMethod,
    removeParentPaymentMethod,
    updateLimits,
    changePin,
    markTxNormal,
    setLogoutConfirmOpen,
    openService,
  } = useApp();

  const [profileView, setProfileView] = useState<'main' | 'edit' | 'pin'>(initialProfileView);

  const child = childrenMap[selectedChildId];
  const childTxs = transactions.filter(
    (t) => t.childId === selectedChildId && (t.actorRole ?? 'anak') === 'anak'
  );
  const ortuWalletTxs = transactions.filter((t) => t.actorRole === 'ortu');
  const childReqs = requests.filter((r) => r.childId === selectedChildId);
  const pendingReqs = childReqs.filter((r) => r.status === 'Menunggu');
  const decidedReqs = childReqs.filter((r) => r.status !== 'Menunggu');

  const [sakuAmount, setSakuAmount] = useState(child.limits.routineAmount);
  const [sakuNote, setSakuNote] = useState('Uang saku minggu ini');
  const [sakuRoutine, setSakuRoutine] = useState(child.limits.routineAuto);

  const [txFilter, setTxFilter] = useState<'Semua' | 'Belum ada struk' | 'Besar'>('Semua');
  const [reqTab, setReqTab] = useState<'Menunggu' | 'Riwayat'>('Menunggu');
  const [rejectQuick, setRejectQuick] = useState('Belum perlu');
  const [rejectNote, setRejectNote] = useState('Belum perlu, bisa didiskusikan lagi minggu depan');

  // Top-Up Saldo (B10) state
  const [topUpAmount, setTopUpAmount] = useState(500_000);
  const [topUpCategory, setTopUpCategory] = useState<ParentTopUpCategory>('Transfer Bank / VA');
  const [topUpMethodId, setTopUpMethodId] = useState('bca-va');
  const [topUpStage, setTopUpStage] = useState<'form' | 'verify' | 'success'>(initialTopUpStage);
  const [topUpCode, setTopUpCode] = useState('8801081234567890');
  const [isVerifyingTopUp, setIsVerifyingTopUp] = useState(false);

  // Payment Methods (B11) add form state
  const [showAddMethod, setShowAddMethod] = useState(false);
  const [newPmType, setNewPmType] = useState<PaymentMethodType>('bank');
  const [newPmProvider, setNewPmProvider] = useState('Bank BNI');
  const [newPmNumber, setNewPmNumber] = useState('');
  const [newPmHolder, setNewPmHolder] = useState(family.parentName);

  // Chart & Statistik (B1 & B12) state
  const [chartPreset, setChartPreset] = useState<TimeRangePreset>('1W');
  const [customStart, setCustomStart] = useState('2026-12-04');
  const [customEnd, setCustomEnd] = useState(TODAY_ISO);
  const [pieCatFilter, setPieCatFilter] = useState<TxCategory | null>(null);

  const ortuMethods = paymentMethods.filter((m) => m.owner === 'ortu');
  const defaultOrtuMethod = ortuMethods.find((m) => m.isDefault) || ortuMethods[0];

  // Local draft state for B9 Pengaturan Limit so changes only commit on "Simpan Perubahan"
  const [draftLimits, setDraftLimits] = useState<ChildLimits>(() => ({ ...child.limits }));

  useEffect(() => {
    setSakuAmount(child.limits.routineAmount);
    setSakuRoutine(child.limits.routineAuto);
  }, [selectedChildId, child.limits.routineAmount, child.limits.routineAuto]);

  useEffect(() => {
    setDraftLimits({ ...child.limits });
  }, [selectedChildId, child.limits]);

  useEffect(() => {
    if (screen !== 'B10') {
      setTopUpStage('form');
      setIsVerifyingTopUp(false);
    }
    if (screen !== 'B5') {
      setProfileView('main');
    }
  }, [screen]);

  const isLimitsDirty =
    draftLimits.daily !== child.limits.daily ||
    draftLimits.monthly !== child.limits.monthly ||
    draftLimits.perTx !== child.limits.perTx ||
    draftLimits.routineAmount !== child.limits.routineAmount ||
    draftLimits.routineSchedule !== child.limits.routineSchedule ||
    draftLimits.routineAuto !== child.limits.routineAuto ||
    draftLimits.requireReceipt !== child.limits.requireReceipt ||
    draftLimits.notifyEveryTx !== child.limits.notifyEveryTx ||
    draftLimits.blockLateReceipt !== child.limits.blockLateReceipt;

  const patchDraft = (patch: Partial<ChildLimits>) => {
    setDraftLimits((prev) => ({ ...prev, ...patch }));
  };

  const ChildSwitcher = () => (
    <NeoChildSwitcher
      childrenMap={childrenMap}
      selectedChildId={selectedChildId}
      onSelect={setSelectedChildId}
    />
  );

  if (screen === 'B1') {
    const topReq = pendingReqs[0];
    const saldoFontSize = getBalanceFontSize(child.saldo, 'stat');
    const spentFontSize = getBalanceFontSize(child.spentMonth, 'stat');

    return (
      <div className="neo-screen">
        <div className="neo-topbar">
          <div style={{ minWidth: 0, flex: 1 }}>
            <h1
              className="truncate"
              style={{ margin: 0, fontSize: '20px', fontWeight: 900, letterSpacing: '-0.03em' }}
            >
              Ringkasan Keluarga
            </h1>
            <div
              className="truncate"
              style={{ fontSize: '12px', fontWeight: 600, color: 'var(--neo-muted)', marginTop: '2px' }}
            >
              {family.parentName} • Mengelola {child.name}
            </div>
          </div>
          <button
            type="button"
            aria-label="Buka Profil Orang Tua"
            onClick={() => go('B5')}
            className="neo-pressable"
            style={{
              width: '44px',
              height: '44px',
              borderRadius: '12px',
              border: 'var(--border-ctl)',
              background: `var(--neo-${family.parentAvatarColor})`,
              display: 'grid',
              placeItems: 'center',
              fontSize: family.parentAvatarEmoji ? '20px' : '16px',
              fontWeight: 900,
              flexShrink: 0,
            }}
          >
            {family.parentAvatarEmoji ||
              (family.parentName.replace(/^Ibu\s+|^Bapak\s+/i, '')[0] || 'S').toUpperCase()}
          </button>
        </div>

        <div className="neo-scroll-body">
          {/* Saldo Utama Orang Tua Hero Card */}
          <NeoCard variant="violet" hero padding="16px" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '8px' }}>
              <div style={{ minWidth: 0 }}>
                <div style={{ fontSize: '11.5px', fontWeight: 800, letterSpacing: '0.03em', textTransform: 'uppercase' }}>
                  Saldo Utama Orang Tua
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginTop: '4px', minWidth: 0 }}>
                  {defaultOrtuMethod && <BrandLogo name={defaultOrtuMethod.provider} size="sm" />}
                  <span className="truncate" style={{ fontSize: '11.5px', fontWeight: 700 }}>
                    Dompet Wali • {defaultOrtuMethod ? `${defaultOrtuMethod.provider} ${defaultOrtuMethod.accountLabel}` : 'Belum dipilih'}
                  </span>
                </div>
              </div>
              <NeoBadge color="white">Aktif</NeoBadge>
            </div>
            <div
              className="tabular-nums"
              style={{
                fontSize: getBalanceFontSize(family.parentBalance, 'hero'),
                fontWeight: 900,
                letterSpacing: '-0.03em',
                lineHeight: 1.15,
                wordBreak: 'break-word',
              }}
            >
              {formatRp(family.parentBalance)}
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
              <NeoButton
                variant="lime"
                size="sm"
                icon={<PlusCircle size={15} strokeWidth={2.75} />}
                onClick={() => go('B10')}
              >
                Top-Up Saldo
              </NeoButton>
              <NeoButton
                variant="secondary"
                size="sm"
                icon={<CreditCard size={15} strokeWidth={2.5} />}
                onClick={() => go('B11')}
              >
                Metode Bayar
              </NeoButton>
            </div>
          </NeoCard>

          <ChildSwitcher />

          {/* Equal-height 2-Column Summary Cards (Overflow-Safe up to Tens of Millions) */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', alignItems: 'stretch' }}>
            <NeoCard
              variant="lime"
              padding="12px"
              onClick={() => go('B2')}
              style={{
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                height: '100%',
                minWidth: 0,
              }}
            >
              <div className="truncate" style={{ fontSize: '11.5px', fontWeight: 800 }}>
                Saldo {child.name}
              </div>
              <div
                className="tabular-nums truncate"
                style={{
                  fontSize: saldoFontSize,
                  fontWeight: 900,
                  margin: '4px 0 8px',
                  letterSpacing: '-0.02em',
                }}
              >
                {formatRp(child.saldo)}
              </div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '4px', fontSize: '11.5px', fontWeight: 800 }}>
                <span className="truncate">Kirim uang saku</span>
                <ChevronRight size={14} strokeWidth={3} style={{ flexShrink: 0 }} />
              </div>
            </NeoCard>

            <NeoCard
              variant="surface"
              padding="12px"
              onClick={() => go('B3')}
              style={{
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                height: '100%',
                minWidth: 0,
              }}
            >
              <div
                className="truncate"
                style={{ fontSize: '11.5px', fontWeight: 700, color: 'var(--neo-muted)' }}
              >
                Pengeluaran bln ini
              </div>
              <div
                className="tabular-nums truncate"
                style={{
                  fontSize: spentFontSize,
                  fontWeight: 900,
                  margin: '4px 0 8px',
                  letterSpacing: '-0.02em',
                }}
              >
                {formatRp(child.spentMonth)}
              </div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '4px', fontSize: '11.5px', fontWeight: 800 }}>
                <span className="truncate">Aktivitas anak</span>
                <ChevronRight size={14} strokeWidth={3} style={{ flexShrink: 0 }} />
              </div>
            </NeoCard>
          </div>

          {/* Pending Request Card */}
          {topReq ? (
            <NeoCard variant="yellow" padding="12px 16px" style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
                <strong className="truncate" style={{ fontSize: '13.5px', fontWeight: 900 }}>
                  Permintaan dari {topReq.childName}
                </strong>
                <NeoSplitBadge left="MENUNGGU" right={`${pendingReqs.length}`} color="orange" />
              </div>
              <div className="tabular-nums" style={{ fontSize: '22px', fontWeight: 900, letterSpacing: '-0.03em' }}>
                {formatRp(topReq.amount)}
              </div>
              <div style={{ fontSize: '12px', fontWeight: 700, lineHeight: 1.4 }}>
                {topReq.reason} • {topReq.category}
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', marginTop: '4px' }}>
                <NeoButton
                  variant="danger"
                  size="sm"
                  icon={<X size={15} strokeWidth={3} />}
                  onClick={() => {
                    setActiveRequestId(topReq.id);
                    go('B8');
                  }}
                >
                  Tolak
                </NeoButton>
                <NeoButton
                  variant="primary"
                  size="sm"
                  icon={<Check size={15} strokeWidth={3} />}
                  onClick={() => requestApprove(topReq.id)}
                >
                  Setujui
                </NeoButton>
              </div>
            </NeoCard>
          ) : (
            <NeoCard variant="lime" padding="12px 16px" style={{ textAlign: 'center' }}>
              <strong style={{ fontSize: '13px', fontWeight: 900 }}>
                Semua permintaan {child.name} sudah Anda tanggapi!
              </strong>
            </NeoCard>
          )}

          {/* Quick Limit Controls */}
          <NeoCard variant="surface" padding="16px" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <strong style={{ fontSize: '13.5px', fontWeight: 900 }}>Pengaturan Limit</strong>
              <button
                type="button"
                onClick={() => go('B9')}
                className="neo-pressable neo-hit-44"
                style={{
                  minHeight: '40px',
                  padding: '8px 4px',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '2px',
                  fontSize: '12px',
                  fontWeight: 800,
                  textDecoration: 'underline',
                }}
              >
                <span>Detail</span>
                <ChevronRight size={14} strokeWidth={2.75} />
              </button>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
              <span style={{ fontSize: '12.5px', fontWeight: 700, minWidth: 0 }}>Limit harian</span>
              <NeoStepper
                label="Limit harian"
                value={child.limits.daily}
                step={25000}
                min={25000}
                max={500000}
                onChange={(v) => updateLimits(selectedChildId, { daily: v })}
              />
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
              <span style={{ fontSize: '12.5px', fontWeight: 700, minWidth: 0 }}>Limit bulanan</span>
              <NeoStepper
                label="Limit bulanan"
                value={child.limits.monthly}
                step={250000}
                min={500000}
                max={5000000}
                onChange={(v) => updateLimits(selectedChildId, { monthly: v })}
              />
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
              <span style={{ fontSize: '12.5px', fontWeight: 700 }}>Wajib unggah struk</span>
              <NeoToggle
                checked={child.limits.requireReceipt}
                onChange={() =>
                  updateLimits(selectedChildId, { requireReceipt: !child.limits.requireReceipt })
                }
                ariaLabel="Wajib unggah struk"
              />
            </div>
          </NeoCard>

          {/* 5 Layanan Transaksi Keluarga (Mode Ortu) */}
          <NeoCard variant="surface" padding="12px" style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <strong style={{ fontSize: '13px', fontWeight: 900 }}>Layanan Keluarga</strong>
              <NeoBadge color="violet">Dompet Wali</NeoBadge>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '6px' }}>
              {[
                { id: 'S1' as const, label: 'Tagihan', bg: 'var(--neo-yellow)', icon: <Receipt size={16} strokeWidth={2.5} /> },
                { id: 'S2' as const, label: 'Pulsa', bg: 'var(--neo-mint)', icon: <Smartphone size={16} strokeWidth={2.5} /> },
                { id: 'S5' as const, label: 'E-Wallet', bg: 'var(--neo-lime)', icon: <Wallet size={16} strokeWidth={2.5} /> },
                { id: 'S3' as const, label: 'Patungan', bg: 'var(--neo-violet)', icon: <Users size={16} strokeWidth={2.5} /> },
                { id: 'S4' as const, label: 'Hadiah', bg: 'var(--neo-magenta)', icon: <Gift size={16} strokeWidth={2.5} /> },
              ].map((srv) => (
                <button
                  key={srv.id}
                  type="button"
                  onClick={() => openService(srv.id, 'ortu')}
                  className="neo-pressable"
                  style={{
                    minHeight: '56px',
                    padding: '6px 2px',
                    borderRadius: '12px',
                    border: '2px solid #000000',
                    background: srv.bg,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '4px',
                  }}
                >
                  {srv.icon}
                  <span style={{ fontSize: '11px', fontWeight: 800, whiteSpace: 'nowrap' }}>{srv.label}</span>
                </button>
              ))}
            </div>
          </NeoCard>

          {/* Compact 7-Day Spending Chart Card with Link to Dedicated Pie Analytics (B12) */}
          <NeoSpendingChartCard
            transactions={transactions}
            childId={selectedChildId}
            title={`Pengeluaran 7 Hari • ${child.name}`}
            onOpenAnalytics={() => {
              setPieCatFilter(null);
              go('B12');
            }}
          />
        </div>

        <NeoBottomNav role="ortu" current="B1" />
      </div>
    );
  }

  if (screen === 'B2') {
    const insufficientParent = sakuAmount > family.parentBalance;
    const invalidSaku = sakuAmount < 1000 || insufficientParent;
    return (
      <div className="neo-screen">
        <NeoHeader title="Kirim Uang Saku" subtitle={`Untuk ${child.name} (${child.level})`} backTo="B1" />
        <div className="neo-scroll-body">
          <NeoCard variant="surface" padding="12px" style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div
              style={{
                width: '40px',
                height: '40px',
                borderRadius: '12px',
                border: '2px solid #000',
                background: 'var(--neo-violet)',
                display: 'grid',
                placeItems: 'center',
                fontWeight: 900,
                fontSize: '17px',
                flexShrink: 0,
              }}
            >
              {child.name[0]}
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <strong style={{ fontSize: '14.5px', fontWeight: 900 }}>{child.name}</strong>
              <div className="tabular-nums" style={{ fontSize: '12px', fontWeight: 700, color: 'var(--neo-muted)' }}>
                Saldo saat ini {formatRp(child.saldo)}
              </div>
            </div>
          </NeoCard>

          <NeoCurrencyInput
            label="Nominal Uang Saku"
            rightTag="Min. Rp 1.000"
            value={sakuAmount}
            onChange={setSakuAmount}
            accentBg={invalidSaku ? '#FFE4D9' : 'var(--neo-lime)'}
          />
          <NeoQuickChips
            compact
            ariaLabel="Pilihan cepat nominal uang saku"
            options={[
              { label: 'Rp 100rb', value: 100000 },
              { label: 'Rp 250rb', value: 250000 },
              { label: 'Rp 500rb', value: 500000 },
              { label: 'Rp 1jt', value: 1000000 },
            ]}
            selected={sakuAmount}
            onSelect={setSakuAmount}
          />
          <NeoInput label="Catatan untuk Anak" value={sakuNote} onChange={(e) => setSakuNote(e.target.value)} />

          <NeoCard variant="surface" padding="12px 16px">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px' }}>
              <div style={{ minWidth: 0 }}>
                <div style={{ fontSize: '13px', fontWeight: 900 }}>Jadikan rutin ({child.limits.routineSchedule})</div>
                <div style={{ fontSize: '11.5px', fontWeight: 600, color: 'var(--neo-muted)' }}>
                  Dikirim otomatis sesuai jadwal, dapat Anda ubah kapan saja
                </div>
              </div>
              <NeoToggle
                checked={sakuRoutine}
                onChange={() => setSakuRoutine(!sakuRoutine)}
                ariaLabel="Jadikan uang saku rutin"
              />
            </div>
          </NeoCard>

          <NeoCard
            variant={insufficientParent ? 'yellow' : 'grey'}
            padding="12px 16px"
            style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px' }}
          >
            <div style={{ minWidth: 0 }}>
              <div style={{ fontSize: '11.5px', fontWeight: 700, color: 'var(--neo-muted)' }}>
                Sumber: Saldo Utama Anda
              </div>
              <strong className="tabular-nums" style={{ fontSize: '14px', fontWeight: 900 }}>
                {formatRp(family.parentBalance)}
              </strong>
            </div>
            <NeoButton variant="secondary" size="sm" fullWidth={false} onClick={() => go('B10')}>
              Top-Up
            </NeoButton>
          </NeoCard>
        </div>
        <div className="neo-foot-dock">
          <NeoButton
            variant="primary"
            disabled={invalidSaku}
            icon={<Send size={16} strokeWidth={2.5} />}
            onClick={() => sendAllowance(selectedChildId, sakuAmount, sakuNote, sakuRoutine)}
          >
            Kirim {formatRp(sakuAmount)} ke {child.name}
          </NeoButton>
        </div>
      </div>
    );
  }

  if (screen === 'B3') {
    const outflows = childTxs.filter((t) => t.amount < 0);
    const filtered = outflows.filter((t) => {
      if (txFilter === 'Belum ada struk') return !t.hasReceipt;
      if (txFilter === 'Besar') return Math.abs(t.amount) >= 25000;
      return true;
    });

    const totalOut = outflows.reduce((acc, t) => acc + Math.abs(t.amount), 0);
    const makanSum = outflows
      .filter((t) => t.category === 'Makan & Minum')
      .reduce((acc, t) => acc + Math.abs(t.amount), 0);
    const eduSum = outflows
      .filter((t) => t.category === 'Pendidikan')
      .reduce((acc, t) => acc + Math.abs(t.amount), 0);
    const makanPct = totalOut > 0 ? Math.round((makanSum / totalOut) * 100) : 0;
    const eduPct = totalOut > 0 ? Math.round((eduSum / totalOut) * 100) : 0;
    const otherPct = totalOut > 0 ? Math.max(0, 100 - makanPct - eduPct) : 0;

    const categories = [
      { label: 'Makan & Minum', pct: makanPct, bg: 'var(--neo-mint)' },
      { label: 'Pendidikan', pct: eduPct, bg: 'var(--neo-yellow)' },
      { label: 'Transfer & Lainnya', pct: otherPct, bg: 'var(--neo-magenta)' },
    ];

    return (
      <div className="neo-screen">
        <NeoHeader
          title={`Aktivitas ${child.name}`}
          subtitle={`Pengeluaran tercatat ${formatRp(totalOut)}`}
          backTo="B1"
        />
        <div className="neo-scroll-body">
          <NeoSelect<'Semua' | 'Belum ada struk' | 'Besar'>
            label="Filter Aktivitas"
            ariaLabel="Filter transaksi anak"
            value={txFilter}
            onChange={setTxFilter}
            options={[
              { label: `Semua Pengeluaran (${outflows.length})`, value: 'Semua' },
              {
                label: `Belum Ada Struk (${outflows.filter((t) => !t.hasReceipt).length})`,
                value: 'Belum ada struk',
              },
              { label: 'Transaksi Besar (≥ Rp 25.000)', value: 'Besar' },
            ]}
          />

          <NeoCard variant="surface" padding="12px 16px" style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <strong style={{ fontSize: '13.5px', fontWeight: 900 }}>Ringkasan Kategori</strong>
              <strong className="tabular-nums" style={{ fontSize: '13.5px', fontWeight: 900 }}>
                {formatRp(totalOut)}
              </strong>
            </div>
            {categories.map((cat) => (
              <div key={cat.label} style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', fontWeight: 700 }}>
                  <span>{cat.label}</span>
                  <span className="tabular-nums">{cat.pct}%</span>
                </div>
                <NeoProgressBar
                  value={cat.pct}
                  label={`${cat.label} ${cat.pct}%`}
                  fillColor={cat.bg}
                  height={10}
                />
              </div>
            ))}
          </NeoCard>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {filtered.length === 0 ? (
              <NeoCard variant="surface" padding="16px" style={{ textAlign: 'center' }}>
                <strong style={{ fontSize: '13px', fontWeight: 800 }}>
                  Tidak ada transaksi pada filter ini.
                </strong>
              </NeoCard>
            ) : (
              filtered.map((tx) => (
                <NeoCard
                  key={tx.id}
                  variant="surface"
                  padding="12px"
                  onClick={() => {
                    setActiveTxId(tx.id);
                    go('B4');
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    {resolveBrandKey(tx.title) ? (
                      <BrandLogo name={tx.title} size="md" />
                    ) : (
                      <span
                        style={{
                          width: '40px',
                          height: '40px',
                          borderRadius: '12px',
                          border: 'var(--border-ctl)',
                          background: tx.hasReceipt ? 'var(--neo-lime)' : 'var(--neo-yellow)',
                          display: 'grid',
                          placeItems: 'center',
                          flexShrink: 0,
                        }}
                      >
                        <Receipt size={18} strokeWidth={2.5} />
                      </span>
                    )}
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div className="truncate" style={{ fontSize: '13.5px', fontWeight: 800 }}>
                        {tx.title}
                      </div>
                      <div className="truncate" style={{ fontSize: '11.5px', fontWeight: 600, color: 'var(--neo-muted)' }}>
                        {tx.timeLabel}
                      </div>
                    </div>
                    <div
                      style={{
                        textAlign: 'right',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'flex-end',
                        gap: '4px',
                        flexShrink: 0,
                      }}
                    >
                      <span className="tabular-nums" style={{ fontSize: '13.5px', fontWeight: 900, whiteSpace: 'nowrap' }}>
                        -{formatRp(tx.amount)}
                      </span>
                      <NeoBadge
                        color={tx.markedNormal ? 'mint' : tx.hasReceipt ? 'lime' : 'yellow'}
                      >
                        {tx.markedNormal ? 'Wajar ✓' : tx.hasReceipt ? 'Struk terlampir' : 'Belum ada struk'}
                      </NeoBadge>
                    </div>
                    <ChevronRight size={16} strokeWidth={2.75} style={{ flexShrink: 0 }} />
                  </div>
                </NeoCard>
              ))
            )}
          </div>
        </div>
      </div>
    );
  }

  if (screen === 'B4') {
    const tx = transactions.find((t) => t.id === activeTxId) || childTxs[0];
    return (
      <div className="neo-screen">
        <NeoHeader title="Detail Transaksi" subtitle={`Pengeluaran oleh ${child.name}`} backTo="B3" />
        <div className="neo-scroll-body">
          <NeoCard variant="surface" padding="12px 16px">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
              <NeoBadge color={tx.hasReceipt ? 'lime' : 'yellow'}>
                {tx.hasReceipt ? 'Struk terlampir' : 'Belum ada struk'}
              </NeoBadge>
              {tx.markedNormal && <NeoBadge color="mint">Ditandai Wajar</NeoBadge>}
            </div>
            <div className="tabular-nums" style={{ fontSize: '26px', fontWeight: 900, margin: '8px 0' }}>
              {tx.amount < 0 ? '-' : '+'}
              {formatRp(tx.amount)}
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '12px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: '12px' }}>
                <span style={{ color: 'var(--neo-muted)', fontWeight: 600 }}>Oleh</span>
                <strong>{child.name}</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: '12px' }}>
                <span style={{ color: 'var(--neo-muted)', fontWeight: 600 }}>Waktu</span>
                <strong>{tx.timeLabel}</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: '12px' }}>
                <span style={{ color: 'var(--neo-muted)', fontWeight: 600 }}>Metode</span>
                <strong>{tx.method}</strong>
              </div>
            </div>
          </NeoCard>

          <div className="neo-receipt">
            <div style={{ textAlign: 'center', fontWeight: 900, fontSize: '13px' }}>
              {tx.title.toUpperCase()}
            </div>
            <div style={{ textAlign: 'center', fontSize: '11px', color: 'var(--neo-muted)' }}>
              {tx.merchantAddress || 'Yogyakarta • Indonesia'}
            </div>
            <hr />
            {tx.receiptItems ? (
              tx.receiptItems.map((it) => (
                <div key={it.name} style={{ display: 'flex', justifyContent: 'space-between', gap: '8px' }}>
                  <span>
                    {it.name} x{it.qty}
                  </span>
                  <span className="tabular-nums">{formatRp(it.price)}</span>
                </div>
              ))
            ) : (
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: '8px' }}>
                <span>{tx.subtitle}</span>
                <span className="tabular-nums">{formatRp(tx.amount)}</span>
              </div>
            )}
            <hr />
            <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 900 }}>
              <span>TOTAL</span>
              <span className="tabular-nums">{formatRp(tx.amount)}</span>
            </div>
            <div style={{ textAlign: 'center', fontSize: '11px', color: 'var(--neo-muted)', marginTop: '8px' }}>
              No. {tx.receiptNo || 'BELUM-ADA-STRUK'}
            </div>
          </div>
        </div>
        <div className="neo-foot-dock">
          <NeoButton
            variant="primary"
            icon={<Check size={16} strokeWidth={3} />}
            onClick={() => markTxNormal(tx.id)}
          >
            Tandai Wajar
          </NeoButton>
          <NeoButton
            variant="secondary"
            size="sm"
            onClick={() => {
              showToast(`Pengingat klarifikasi dikirim ke ${child.name}`);
              go('B3');
            }}
          >
            Tanyakan ke {child.name}
          </NeoButton>
        </div>
      </div>
    );
  }

  if (screen === 'B5') {
    if (profileView === 'edit') {
      return (
        <NeoEditProfileView
          role="ortu"
          initialName={family.parentName}
          initialEmail={family.parentEmail}
          initialPhone={family.parentPhone}
          initialColor={family.parentAvatarColor}
          initialEmoji={family.parentAvatarEmoji}
          onBack={() => setProfileView('main')}
          onSave={(data) => {
            updateFamily({
              parentName: data.name,
              parentEmail: data.email,
              parentPhone: data.phone,
              parentAvatarColor: data.avatarColor,
              parentAvatarEmoji: data.avatarEmoji,
            });
            showToast('Profil Anda berhasil diperbarui!');
            setProfileView('main');
          }}
        />
      );
    }
    if (profileView === 'pin') {
      return (
        <NeoChangePinView
          role="ortu"
          onBack={() => setProfileView('main')}
          onSubmitPin={(oldP, newP, confP) => changePin('ortu', oldP, newP, confP)}
        />
      );
    }

    const parentInitial = (family.parentName.replace(/^Ibu\s+|^Bapak\s+/i, '')[0] || 'S').toUpperCase();
    return (
      <div className="neo-screen">
        <NeoHeader title="Profil Orang Tua" subtitle={family.familyName} />
        <div className="neo-scroll-body">
          <NeoCard
            variant="surface"
            padding="16px"
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '10px',
              textAlign: 'center',
            }}
          >
            <div
              style={{
                width: '64px',
                height: '64px',
                borderRadius: '16px',
                border: 'var(--border-hero)',
                background: `var(--neo-${family.parentAvatarColor})`,
                display: 'grid',
                placeItems: 'center',
                fontSize: family.parentAvatarEmoji ? '28px' : '24px',
                fontWeight: 900,
              }}
            >
              {family.parentAvatarEmoji || parentInitial}
            </div>
            <div style={{ width: '100%' }}>
              <h2 className="truncate" style={{ margin: 0, fontSize: '20px', fontWeight: 900 }}>
                {family.parentName}
              </h2>
              <div style={{ fontSize: '12px', fontWeight: 600, color: 'var(--neo-muted)', marginTop: '2px' }}>
                Wali Utama • Kode {family.familyCode}
              </div>
              <div className="truncate" style={{ fontSize: '11.5px', fontWeight: 700, color: 'var(--neo-muted)', marginTop: '4px' }}>
                {family.parentEmail} • {family.parentPhone}
              </div>
            </div>
            <NeoButton
              variant="secondary"
              size="sm"
              fullWidth={false}
              icon={<Pencil size={14} strokeWidth={2.75} />}
              onClick={() => setProfileView('edit')}
            >
              Edit Profil
            </NeoButton>
          </NeoCard>

          <NeoCard variant="surface" padding="16px" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <strong style={{ fontSize: '13.5px', fontWeight: 900 }}>Anggota Keluarga Anda</strong>
            {(['raka', 'nayla'] as ChildId[]).map((cid) => {
              const c = childrenMap[cid];
              return (
                <React.Fragment key={cid}>
                  <hr className="neo-divider" />
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <span
                      style={{
                        width: '36px',
                        height: '36px',
                        borderRadius: '10px',
                        border: '2px solid #000',
                        background: `var(--neo-${c.avatarColor})`,
                        display: 'grid',
                        placeItems: 'center',
                        fontSize: c.avatarEmoji ? '17px' : '14px',
                        fontWeight: 900,
                        flexShrink: 0,
                      }}
                    >
                      {c.avatarEmoji || c.name[0]}
                    </span>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <strong className="truncate" style={{ display: 'block', fontSize: '13.5px' }}>
                        {c.name}
                      </strong>
                      <div style={{ fontSize: '11.5px', fontWeight: 600, color: 'var(--neo-muted)' }}>
                        Anak • {c.level}
                      </div>
                    </div>
                    <NeoBadge color="lime">Aktif</NeoBadge>
                  </div>
                </React.Fragment>
              );
            })}
            <NeoButton
              variant="secondary"
              size="sm"
              icon={<Plus size={15} strokeWidth={2.5} />}
              onClick={() => go('C5')}
            >
              Bagikan Kode Keluarga
            </NeoButton>
          </NeoCard>

          <NeoCard
            variant="surface"
            padding="16px"
            onClick={() => go('B11')}
            style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px' }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', minWidth: 0 }}>
              {defaultOrtuMethod ? (
                <BrandLogo name={defaultOrtuMethod.provider} size="md" />
              ) : (
                <span
                  style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '12px',
                    border: '2px solid #000',
                    background: 'var(--neo-lime)',
                    display: 'grid',
                    placeItems: 'center',
                    flexShrink: 0,
                  }}
                >
                  <CreditCard size={18} strokeWidth={2.5} />
                </span>
              )}
              <div style={{ minWidth: 0 }}>
                <strong className="truncate" style={{ display: 'block', fontSize: '13.5px', fontWeight: 900 }}>
                  Metode Pembayaran Anda
                </strong>
                <div className="truncate" style={{ fontSize: '11.5px', fontWeight: 600, color: 'var(--neo-muted)' }}>
                  {defaultOrtuMethod ? `Utama: ${defaultOrtuMethod.provider} ${defaultOrtuMethod.accountLabel}` : 'Kelola rekening & e-wallet'}
                </div>
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexShrink: 0 }}>
              <NeoBadge color="mint">{ortuMethods.length}</NeoBadge>
              <ChevronRight size={16} strokeWidth={2.75} />
            </div>
          </NeoCard>

          <NeoCard variant="surface" padding="16px" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <strong style={{ fontSize: '13.5px', fontWeight: 900 }}>Keamanan & Notifikasi</strong>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
              <div style={{ minWidth: 0 }}>
                <div style={{ fontSize: '12.5px', fontWeight: 800 }}>Ringkasan mingguan</div>
                <div style={{ fontSize: '11px', fontWeight: 600, color: 'var(--neo-muted)' }}>
                  Kirim laporan pengeluaran keluarga tiap Minggu
                </div>
              </div>
              <NeoToggle
                checked={family.weeklyDigest}
                onChange={() => updateFamily({ weeklyDigest: !family.weeklyDigest })}
                ariaLabel="Ringkasan mingguan"
              />
            </div>
            <hr className="neo-divider" />
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
              <div style={{ minWidth: 0 }}>
                <div style={{ fontSize: '12.5px', fontWeight: 800 }}>PIN untuk persetujuan</div>
                <div style={{ fontSize: '11px', fontWeight: 600, color: 'var(--neo-muted)' }}>
                  Wajibkan PIN 6 digit Anda saat menyetujui dana
                </div>
              </div>
              <NeoToggle
                checked={family.pinForApproval}
                onChange={() => updateFamily({ pinForApproval: !family.pinForApproval })}
                ariaLabel="PIN untuk persetujuan"
              />
            </div>
            <hr className="neo-divider" />
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
              <div style={{ minWidth: 0 }}>
                <div style={{ fontSize: '12.5px', fontWeight: 800 }}>Verifikasi Biometrik</div>
                <div style={{ fontSize: '11px', fontWeight: 600, color: 'var(--neo-muted)' }}>
                  Sidik jari / Face ID saat konfirmasi transaksi Anda
                </div>
              </div>
              <NeoToggle
                checked={family.biometricApproval}
                onChange={() => updateFamily({ biometricApproval: !family.biometricApproval })}
                ariaLabel="Verifikasi biometrik orang tua"
              />
            </div>
            <hr className="neo-divider" />
            <button
              type="button"
              onClick={() => setProfileView('pin')}
              className="neo-pressable"
              style={{
                width: '100%',
                minHeight: '44px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: '8px',
                textAlign: 'left',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', minWidth: 0 }}>
                <span
                  style={{
                    width: '34px',
                    height: '34px',
                    borderRadius: '10px',
                    border: '2px solid #000',
                    background: 'var(--neo-yellow)',
                    display: 'grid',
                    placeItems: 'center',
                    flexShrink: 0,
                  }}
                >
                  <KeyRound size={16} strokeWidth={2.75} />
                </span>
                <div style={{ minWidth: 0 }}>
                  <div style={{ fontSize: '12.5px', fontWeight: 800 }}>Ubah PIN Transaksi</div>
                  <div style={{ fontSize: '11px', fontWeight: 600, color: 'var(--neo-muted)' }}>
                    Perbarui PIN 6 digit keamanan Anda
                  </div>
                </div>
              </div>
              <ChevronRight size={16} strokeWidth={2.75} style={{ flexShrink: 0 }} />
            </button>
          </NeoCard>

          <NeoButton
            variant="danger"
            size="sm"
            icon={<LogOut size={16} strokeWidth={2.5} />}
            onClick={() => setLogoutConfirmOpen(true)}
          >
            Keluar dari Akun
          </NeoButton>
        </div>
        <NeoBottomNav role="ortu" current="B5" />
      </div>
    );
  }

  if (screen === 'B6') {
    return (
      <div className="neo-screen">
        <NeoHeader
          title="Permintaan Uang"
          subtitle={`Dari ${child.name} • ${pendingReqs.length} menunggu persetujuan Anda`}
        />
        <div className="neo-scroll-body">
          <NeoQuickChips
            compact
            ariaLabel="Tab status permintaan uang"
            options={[
              { label: `Menunggu (${pendingReqs.length})`, value: 'Menunggu' },
              { label: `Riwayat (${decidedReqs.length})`, value: 'Riwayat' },
            ]}
            selected={reqTab}
            onSelect={setReqTab}
          />

          {reqTab === 'Menunggu' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {pendingReqs.length === 0 ? (
                <NeoCard variant="lime" padding="16px" style={{ textAlign: 'center' }}>
                  <strong style={{ fontSize: '13.5px', fontWeight: 900 }}>
                    Tidak ada permintaan menunggu!
                  </strong>
                </NeoCard>
              ) : (
                pendingReqs.map((r) => (
                  <NeoCard
                    key={r.id}
                    variant="yellow"
                    padding="12px 16px"
                    style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '6px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <NeoBadge color="mint">{r.childName}</NeoBadge>
                        <NeoBadge color="white">{r.category}</NeoBadge>
                      </div>
                      <span style={{ fontSize: '11.5px', fontWeight: 700 }}>{r.timeLabel}</span>
                    </div>
                    <div className="tabular-nums" style={{ fontSize: '22px', fontWeight: 900 }}>
                      {formatRp(r.amount)}
                    </div>
                    <div style={{ fontSize: '12.5px', fontWeight: 700, lineHeight: 1.4 }}>{r.reason}</div>
                    {r.hasPhotoProof && (
                      <NeoBadge color="mint" style={{ alignSelf: 'flex-start' }}>
                        Foto bukti terlampir
                      </NeoBadge>
                    )}
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', marginTop: '4px' }}>
                      <NeoButton
                        variant="danger"
                        size="sm"
                        icon={<X size={15} strokeWidth={3} />}
                        onClick={() => {
                          setActiveRequestId(r.id);
                          go('B8');
                        }}
                      >
                        Tolak
                      </NeoButton>
                      <NeoButton
                        variant="primary"
                        size="sm"
                        icon={<Check size={15} strokeWidth={3} />}
                        onClick={() => requestApprove(r.id)}
                      >
                        Setujui
                      </NeoButton>
                    </div>
                  </NeoCard>
                ))
              )}
            </div>
          )}

          {reqTab === 'Riwayat' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {decidedReqs.length === 0 ? (
                <NeoCard variant="surface" padding="16px" style={{ textAlign: 'center' }}>
                  <strong style={{ fontSize: '13px', fontWeight: 800 }}>
                    Belum ada riwayat keputusan untuk {child.name}.
                  </strong>
                </NeoCard>
              ) : (
                decidedReqs.map((r) => (
                  <NeoCard key={r.id} variant="surface" padding="12px">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
                      <div style={{ minWidth: 0 }}>
                        <strong className="tabular-nums" style={{ fontSize: '14px', fontWeight: 900 }}>
                          {formatRp(r.amount)}
                        </strong>
                        <div style={{ fontSize: '12px', fontWeight: 600, color: 'var(--neo-muted)' }}>
                          {r.reason}
                        </div>
                        {r.parentNote && (
                          <div style={{ fontSize: '11.5px', fontWeight: 700, marginTop: '4px' }}>
                            Catatan Anda: {r.parentNote}
                          </div>
                        )}
                      </div>
                      <NeoBadge color={r.status === 'Disetujui' ? 'lime' : 'orange'}>
                        {r.status}
                      </NeoBadge>
                    </div>
                  </NeoCard>
                ))
              )}
            </div>
          )}
        </div>
        <NeoBottomNav role="ortu" current="B6" />
      </div>
    );
  }

  if (screen === 'B7') {
    const summary = lastAction || {
      title: 'Permintaan Disetujui',
      subtitle: 'Saldo anak telah diperbarui.',
      rows: [],
      primaryBack: 'B1' as const,
      primaryLabel: 'Kembali ke Ringkasan',
    };
    return (
      <div className="neo-screen">
        <div className="neo-scroll-body" style={{ justifyContent: 'center', paddingTop: '20px' }}>
          <div style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <NeoStarburst size={96} />
            <h1 style={{ margin: 0, fontSize: '24px', fontWeight: 900, letterSpacing: '-0.03em' }}>
              {summary.title}
            </h1>
            <p style={{ margin: 0, fontSize: '13px', fontWeight: 600, color: 'var(--neo-muted)' }}>
              {summary.subtitle}
            </p>
          </div>
          {summary.rows.length > 0 && (
            <NeoCard
              variant="surface"
              padding="12px 16px"
              style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '4px' }}
            >
              {summary.rows.map((r, idx) => (
                <React.Fragment key={r.label}>
                  {idx > 0 && <hr className="neo-divider" />}
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      gap: '12px',
                      fontSize: '12.5px',
                    }}
                  >
                    <span style={{ fontWeight: 600, color: 'var(--neo-muted)' }}>{r.label}</span>
                    <strong className="tabular-nums" style={{ textAlign: 'right' }}>
                      {r.value}
                    </strong>
                  </div>
                </React.Fragment>
              ))}
            </NeoCard>
          )}
        </div>
        <div className="neo-foot-dock">
          <NeoButton variant="primary" onClick={() => go(summary.primaryBack)}>
            {summary.primaryLabel || 'Kembali ke Ringkasan'}
          </NeoButton>
          <NeoButton variant="secondary" size="sm" onClick={() => go('B6')}>
            Lihat Permintaan Lain
          </NeoButton>
        </div>
      </div>
    );
  }

  if (screen === 'B8') {
    const req = requests.find((r) => r.id === activeRequestId) || pendingReqs[0] || requests[0];
    const invalidReject = rejectNote.trim().length < 3;
    return (
      <div className="neo-screen">
        <NeoHeader title="Tolak Permintaan" subtitle={`Dari ${req.childName}`} backTo="B6" />
        <div className="neo-scroll-body">
          <NeoCard variant="yellow" padding="12px 16px">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <NeoBadge color="white">{req.category}</NeoBadge>
              <NeoBadge color="orange">Menunggu</NeoBadge>
            </div>
            <div className="tabular-nums" style={{ fontSize: '24px', fontWeight: 900, margin: '8px 0 4px' }}>
              {formatRp(req.amount)}
            </div>
            <div style={{ fontSize: '12.5px', fontWeight: 700 }}>{req.reason}</div>
          </NeoCard>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <span style={{ fontSize: '12px', fontWeight: 700 }}>Pilih Alasan Cepat</span>
            <NeoQuickChips
              compact
              ariaLabel="Alasan cepat penolakan"
              options={[
                { label: 'Belum perlu', value: 'Belum perlu' },
                { label: 'Di luar anggaran', value: 'Di luar anggaran' },
                { label: 'Ajukan nanti', value: 'Ajukan nanti' },
              ]}
              selected={rejectQuick}
              onSelect={(v) => {
                setRejectQuick(v);
                setRejectNote(`${v}, bisa didiskusikan lagi minggu depan`);
              }}
            />
          </div>

          <NeoTextarea
            label={`Pesan Anda untuk ${req.childName}`}
            value={rejectNote}
            onChange={(e) => setRejectNote(e.target.value)}
          />
        </div>
        <div className="neo-foot-dock">
          <NeoButton
            variant="danger"
            disabled={invalidReject}
            icon={<ShieldAlert size={16} strokeWidth={2.5} />}
            onClick={() => rejectRequest(req.id, rejectQuick, rejectNote)}
          >
            Tolak Permintaan
          </NeoButton>
          <NeoButton variant="secondary" size="sm" onClick={() => go('B6')}>
            Batal
          </NeoButton>
        </div>
      </div>
    );
  }

  if (screen === 'B10') {
    const selectedMethod = TOPUP_METHODS.find((m) => m.id === topUpMethodId) || TOPUP_METHODS[0];
    const filteredMethods = TOPUP_METHODS.filter((m) => m.category === topUpCategory);
    const totalPay = topUpAmount + selectedMethod.fee;
    const invalidTopUp = topUpAmount < 10_000 || topUpAmount > 50_000_000;

    const handleStartVerify = () => {
      if (invalidTopUp) {
        showToast('Nominal Top-Up minimal Rp 10.000 dan maksimal Rp 50.000.000');
        return;
      }
      const suffix = Math.floor(100000 + Math.random() * 899999);
      setTopUpCode(`${selectedMethod.codePrefix}${suffix}`);
      setTopUpStage('verify');
    };

    const handleConfirmVerification = () => {
      if (isVerifyingTopUp) return;
      setIsVerifyingTopUp(true);
      window.setTimeout(() => {
        const ok = topUpParentBalance(
          topUpAmount,
          selectedMethod.label,
          selectedMethod.category,
          selectedMethod.fee,
          topUpCode
        );
        setIsVerifyingTopUp(false);
        if (ok) setTopUpStage('success');
      }, 950);
    };

    if (topUpStage === 'success') {
      return (
        <div className="neo-screen">
          <div className="neo-scroll-body" style={{ justifyContent: 'center', paddingTop: '20px' }}>
            <div style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <NeoStarburst size={96} />
              <h1 style={{ margin: 0, fontSize: '24px', fontWeight: 900, letterSpacing: '-0.03em' }}>
                Top-Up Berhasil!
              </h1>
              <p style={{ margin: 0, fontSize: '13px', fontWeight: 600, color: 'var(--neo-muted)' }}>
                Pembayaran melalui {selectedMethod.label} telah terverifikasi dan Saldo Utama Anda langsung bertambah.
              </p>
            </div>
            <NeoCard variant="surface" padding="16px" style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12.5px' }}>
                <span style={{ color: 'var(--neo-muted)', fontWeight: 600 }}>Metode</span>
                <strong>{selectedMethod.label}</strong>
              </div>
              <hr className="neo-divider" />
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12.5px' }}>
                <span style={{ color: 'var(--neo-muted)', fontWeight: 600 }}>Nominal Masuk</span>
                <strong className="tabular-nums">{formatRp(topUpAmount)}</strong>
              </div>
              <hr className="neo-divider" />
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12.5px' }}>
                <span style={{ color: 'var(--neo-muted)', fontWeight: 600 }}>Biaya Admin</span>
                <strong className="tabular-nums">
                  {selectedMethod.fee === 0 ? 'Gratis' : formatRp(selectedMethod.fee)}
                </strong>
              </div>
              <hr className="neo-divider" />
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}>
                <span style={{ color: 'var(--neo-muted)', fontWeight: 700 }}>Saldo Utama Sekarang</span>
                <strong className="tabular-nums">{formatRp(family.parentBalance)}</strong>
              </div>
            </NeoCard>
          </div>
          <div className="neo-foot-dock">
            <NeoButton variant="primary" onClick={() => go('B1')}>
              Kembali ke Ringkasan
            </NeoButton>
            <NeoButton variant="secondary" size="sm" onClick={() => go('B2')}>
              Kirim Uang Saku ke Anak
            </NeoButton>
          </div>
        </div>
      );
    }

    if (topUpStage === 'verify') {
      return (
        <div className="neo-screen">
          <NeoHeader
            title="Verifikasi Pembayaran"
            subtitle={selectedMethod.label}
            rightSlot={<NeoBadge color="yellow">Menunggu</NeoBadge>}
          />
          <div className="neo-scroll-body">
            <NeoCard variant="yellow" padding="16px" style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', minWidth: 0 }}>
                  <BrandLogo name={selectedMethod.label} size="sm" />
                  <span className="truncate" style={{ fontSize: '12px', fontWeight: 800 }}>
                    {selectedMethod.label}
                  </span>
                </div>
                <NeoBadge color="white">{selectedMethod.category}</NeoBadge>
              </div>
              <div
                className="tabular-nums"
                style={{
                  padding: '12px',
                  borderRadius: '12px',
                  border: '2px solid #000',
                  background: '#FFFFFF',
                  fontSize: '20px',
                  fontWeight: 900,
                  letterSpacing: '0.04em',
                  textAlign: 'center',
                }}
              >
                {topUpCode}
              </div>
              <NeoButton
                variant="secondary"
                size="sm"
                icon={<Copy size={15} strokeWidth={2.5} />}
                onClick={async () => {
                  try {
                    await navigator.clipboard?.writeText(topUpCode);
                  } catch {
                    // Clipboard optional
                  }
                  showToast('Kode pembayaran berhasil disalin!');
                }}
              >
                Salin Kode Pembayaran
              </NeoButton>
            </NeoCard>

            <NeoCard variant="surface" padding="16px" style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <strong style={{ fontSize: '13.5px', fontWeight: 900 }}>Rincian Tagihan Top-Up</strong>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12.5px' }}>
                <span style={{ color: 'var(--neo-muted)', fontWeight: 600 }}>Nominal Isi Saldo</span>
                <strong className="tabular-nums">{formatRp(topUpAmount)}</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12.5px' }}>
                <span style={{ color: 'var(--neo-muted)', fontWeight: 600 }}>Biaya Admin</span>
                <strong className="tabular-nums">
                  {selectedMethod.fee === 0 ? 'Gratis' : formatRp(selectedMethod.fee)}
                </strong>
              </div>
              <hr className="neo-divider" />
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px' }}>
                <strong>Total Pembayaran</strong>
                <strong className="tabular-nums">{formatRp(totalPay)}</strong>
              </div>
            </NeoCard>

            <NeoCard variant="mint" padding="12px 16px" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <Clock size={18} strokeWidth={2.75} style={{ flexShrink: 0 }} />
              <span style={{ fontSize: '12px', fontWeight: 700, lineHeight: 1.4 }}>
                Selesaikan pembayaran melalui {selectedMethod.label}, lalu tekan tombol verifikasi di bawah untuk mengecek status secara instan.
              </span>
            </NeoCard>
          </div>
          <div className="neo-foot-dock">
            <NeoButton
              variant="primary"
              disabled={isVerifyingTopUp}
              icon={<Check size={16} strokeWidth={3} />}
              onClick={handleConfirmVerification}
            >
              {isVerifyingTopUp ? 'Memverifikasi Pembayaran...' : 'Saya Sudah Bayar — Verifikasi'}
            </NeoButton>
            <NeoButton
              variant="secondary"
              size="sm"
              disabled={isVerifyingTopUp}
              onClick={() => setTopUpStage('form')}
            >
              Ubah Metode / Nominal
            </NeoButton>
          </div>
        </div>
      );
    }

    return (
      <div className="neo-screen">
        <NeoHeader title="Top-Up Saldo Utama" subtitle="Tambah dana untuk uang saku anak" backTo="B1" />
        <div className="neo-scroll-body">
          <NeoCard variant="violet" padding="12px 16px" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
            <div>
              <div style={{ fontSize: '11.5px', fontWeight: 800 }}>Saldo Utama Saat Ini</div>
              <div className="tabular-nums" style={{ fontSize: '20px', fontWeight: 900 }}>
                {formatRp(family.parentBalance)}
              </div>
            </div>
            <Wallet size={24} strokeWidth={2.5} />
          </NeoCard>

          <NeoCurrencyInput
            label="Nominal Top-Up"
            rightTag="Min. Rp 10.000"
            value={topUpAmount}
            onChange={setTopUpAmount}
            accentBg={invalidTopUp ? '#FFE4D9' : 'var(--neo-lime)'}
          />
          <NeoQuickChips
            compact
            ariaLabel="Pilihan cepat nominal top-up"
            options={[
              { label: 'Rp 250rb', value: 250_000 },
              { label: 'Rp 500rb', value: 500_000 },
              { label: 'Rp 1jt', value: 1_000_000 },
              { label: 'Rp 2jt', value: 2_000_000 },
            ]}
            selected={topUpAmount}
            onSelect={setTopUpAmount}
          />

          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <span style={{ fontSize: '12px', fontWeight: 700 }}>Kategori Metode Top-Up</span>
            <NeoQuickChips<ParentTopUpCategory>
              compact
              ariaLabel="Kategori metode top-up"
              options={[
                { label: 'Transfer Bank / VA', value: 'Transfer Bank / VA' },
                { label: 'Agen / Minimarket', value: 'Agen / Minimarket' },
                { label: 'E-Wallet', value: 'E-Wallet' },
              ]}
              selected={topUpCategory}
              onSelect={(cat) => {
                setTopUpCategory(cat);
                const firstInCat = TOPUP_METHODS.find((m) => m.category === cat);
                if (firstInCat) setTopUpMethodId(firstInCat.id);
              }}
            />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {filteredMethods.map((m) => {
              const active = m.id === selectedMethod.id;
              return (
                <NeoCard
                  key={m.id}
                  variant={active ? 'lime' : 'surface'}
                  padding="12px"
                  onClick={() => setTopUpMethodId(m.id)}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <BrandLogo name={m.label} size="md" />
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <strong className="truncate" style={{ display: 'block', fontSize: '13.5px' }}>
                        {m.label}
                      </strong>
                      <div style={{ fontSize: '11.5px', fontWeight: 600, color: 'var(--neo-muted)' }}>
                        {m.sub}
                      </div>
                    </div>
                    <NeoBadge color={active ? 'black' : 'white'}>
                      {active ? 'Dipilih' : m.fee === 0 ? 'Gratis' : formatRp(m.fee)}
                    </NeoBadge>
                  </div>
                </NeoCard>
              );
            })}
          </div>

          <NeoCard variant="surface" padding="16px" style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <strong style={{ fontSize: '13.5px', fontWeight: 900 }}>Riwayat Top-Up Terakhir</strong>
            {parentTopUps.slice(0, 3).map((tu, idx) => (
              <React.Fragment key={tu.id}>
                {idx > 0 && <hr className="neo-divider" />}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', minWidth: 0 }}>
                    <BrandLogo name={tu.methodLabel} size="sm" />
                    <div style={{ minWidth: 0 }}>
                      <div className="truncate" style={{ fontSize: '12.5px', fontWeight: 800 }}>
                        {tu.methodLabel}
                      </div>
                      <div style={{ fontSize: '11px', fontWeight: 600, color: 'var(--neo-muted)' }}>
                        {tu.timeLabel}
                      </div>
                    </div>
                  </div>
                  <strong className="tabular-nums" style={{ fontSize: '12.5px', fontWeight: 900 }}>
                    +{formatRp(tu.amount)}
                  </strong>
                </div>
              </React.Fragment>
            ))}
          </NeoCard>

          {ortuWalletTxs.length > 0 && (
            <NeoCard variant="surface" padding="16px" style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <strong style={{ fontSize: '13.5px', fontWeight: 900 }}>Riwayat Layanan Dompet Wali</strong>
              {ortuWalletTxs.slice(0, 4).map((tx, idx) => (
                <React.Fragment key={tx.id}>
                  {idx > 0 && <hr className="neo-divider" />}
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', minWidth: 0 }}>
                      <BrandLogo name={tx.title} size="sm" />
                      <div style={{ minWidth: 0 }}>
                        <div className="truncate" style={{ fontSize: '12.5px', fontWeight: 800 }}>
                          {tx.title}
                        </div>
                        <div className="truncate" style={{ fontSize: '11px', fontWeight: 600, color: 'var(--neo-muted)' }}>
                          {tx.method} • {tx.timeLabel}
                        </div>
                      </div>
                    </div>
                    <strong className="tabular-nums" style={{ fontSize: '12.5px', fontWeight: 900 }}>
                      -{formatRp(tx.amount)}
                    </strong>
                  </div>
                </React.Fragment>
              ))}
            </NeoCard>
          )}
        </div>

        <div className="neo-foot-dock">
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', fontWeight: 700 }}>
            <span>Total Bayar ({selectedMethod.fee === 0 ? 'Gratis admin' : `+${formatRp(selectedMethod.fee)}`})</span>
            <strong className="tabular-nums">{formatRp(totalPay)}</strong>
          </div>
          <NeoButton variant="primary" disabled={invalidTopUp} onClick={handleStartVerify}>
            Lanjut ke Pembayaran • {formatRp(totalPay)}
          </NeoButton>
        </div>
      </div>
    );
  }

  if (screen === 'B11') {
    const providerChoices: Record<PaymentMethodType, string[]> = {
      bank: ['Bank BNI', 'Bank BSI', 'Bank CIMB', 'SeaBank'],
      ewallet: ['OVO', 'DANA', 'ShopeePay'],
      card: ['Kartu Debit BCA', 'Kartu Debit Mandiri', 'Kartu Kredit Visa'],
    };

    return (
      <div className="neo-screen">
        <NeoHeader
          title="Metode Pembayaran"
          subtitle="Kelola rekening bank, kartu & e-wallet Anda"
          backTo="B1"
          rightSlot={
            <NeoButton
              variant="lime"
              size="sm"
              fullWidth={false}
              icon={<Plus size={15} strokeWidth={2.75} />}
              onClick={() => setShowAddMethod((prev) => !prev)}
            >
              {showAddMethod ? 'Tutup' : 'Tambah'}
            </NeoButton>
          }
        />
        <div className="neo-scroll-body">
          {showAddMethod && (
            <NeoCard variant="yellow" padding="16px" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <strong style={{ fontSize: '14px', fontWeight: 900 }}>Tambah Sumber Dana Baru</strong>
              <NeoQuickChips<PaymentMethodType>
                compact
                ariaLabel="Jenis sumber dana"
                options={[
                  { label: 'Rekening Bank', value: 'bank' },
                  { label: 'E-Wallet', value: 'ewallet' },
                  { label: 'Kartu Debit/Kredit', value: 'card' },
                ]}
                selected={newPmType}
                onSelect={(t) => {
                  setNewPmType(t);
                  setNewPmProvider(providerChoices[t][0]);
                }}
              />
              <NeoQuickChips
                compact
                ariaLabel="Pilih penyedia metode pembayaran"
                options={providerChoices[newPmType].map((p) => ({
                  label: p,
                  value: p,
                  icon: <BrandLogo name={p} size="sm" />,
                }))}
                selected={newPmProvider}
                onSelect={setNewPmProvider}
              />
              <NeoInput
                label={newPmType === 'ewallet' ? 'Nomor HP Terdaftar' : 'Nomor Rekening / Kartu'}
                inputMode="numeric"
                placeholder={newPmType === 'ewallet' ? 'Contoh: 081234567890' : 'Contoh: 140009876543'}
                value={newPmNumber}
                onChange={(e) => setNewPmNumber(e.target.value)}
              />
              <NeoInput
                label="Nama Pemilik Rekening"
                value={newPmHolder}
                onChange={(e) => setNewPmHolder(e.target.value)}
              />
              <NeoButton
                variant="primary"
                size="sm"
                icon={<Check size={16} strokeWidth={3} />}
                onClick={() => {
                  const ok = addParentPaymentMethod(newPmType, newPmProvider, newPmNumber, newPmHolder);
                  if (ok) {
                    setNewPmNumber('');
                    setShowAddMethod(false);
                  }
                }}
              >
                Simpan Sumber Dana
              </NeoButton>
            </NeoCard>
          )}

          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <strong style={{ fontSize: '13.5px', fontWeight: 900 }}>Sumber Dana Orang Tua ({ortuMethods.length})</strong>
            {ortuMethods.map((m) => (
              <NeoCard
                key={m.id}
                variant={m.isDefault ? 'lime' : 'surface'}
                padding="16px"
                style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <BrandLogo name={m.provider} size="md" />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <strong className="truncate" style={{ display: 'block', fontSize: '14px', fontWeight: 900 }}>
                      {m.provider}
                    </strong>
                    <div className="truncate" style={{ fontSize: '11.5px', fontWeight: 700, color: 'var(--neo-muted)' }}>
                      {m.accountLabel} • {m.holderName}
                    </div>
                  </div>
                  <NeoToggle
                    checked={m.enabled}
                    onChange={() => togglePaymentMethod(m.id)}
                    ariaLabel={`Aktifkan ${m.provider}`}
                  />
                </div>

                <hr className="neo-divider" />
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
                  {m.isDefault ? (
                    <NeoBadge color="black">Sumber Dana Utama</NeoBadge>
                  ) : (
                    <NeoButton
                      variant="secondary"
                      size="sm"
                      fullWidth={false}
                      disabled={!m.enabled}
                      onClick={() => setDefaultPaymentMethod(m.id)}
                    >
                      Jadikan Utama
                    </NeoButton>
                  )}
                  {!m.isDefault && (
                    <button
                      type="button"
                      aria-label={`Hapus ${m.provider}`}
                      onClick={() => removeParentPaymentMethod(m.id)}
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
                      <Trash2 size={17} strokeWidth={2.5} />
                    </button>
                  )}
                </div>
              </NeoCard>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (screen === 'B12') {
    const rangedOutflows = filterOutflowsByRange(
      transactions,
      selectedChildId,
      chartPreset,
      customStart,
      customEnd
    );
    const totalOut = rangedOutflows.reduce((acc, t) => acc + Math.abs(t.amount), 0);
    const avgSpending = computeAverageSpending(totalOut, chartPreset, customStart, customEnd);
    const pieData = summarizeCategories(rangedOutflows);
    const displayedList = pieCatFilter
      ? rangedOutflows.filter((t) => t.category === pieCatFilter)
      : rangedOutflows;

    return (
      <div className="neo-screen">
        <NeoHeader
          title={`Statistik ${child.name}`}
          subtitle="Analisis pengeluaran & rincian kategori"
          backTo="B1"
        />
        <div className="neo-scroll-body">
          <ChildSwitcher />

          <NeoCard variant="surface" padding="16px" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <span style={{ fontSize: '12px', fontWeight: 800 }}>Pilih Rentang Waktu</span>
            <NeoQuickChips<TimeRangePreset>
              compact
              ariaLabel="Pilih rentang waktu statistik anak"
              options={TIME_RANGE_OPTIONS}
              selected={chartPreset}
              onSelect={(p) => {
                const range = getPresetDateRange(p);
                setChartPreset(p);
                setCustomStart(range.start);
                setCustomEnd(range.end);
                setPieCatFilter(null);
              }}
            />
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '8px' }}>
              <label style={{ display: 'flex', flexDirection: 'column', gap: '4px', fontSize: '11.5px', fontWeight: 700, minWidth: 0 }}>
                <span>Dari tanggal</span>
                <input
                  type="date"
                  value={customStart}
                  max={TODAY_ISO}
                  onChange={(e) => {
                    setCustomStart(e.target.value);
                    setChartPreset('CUSTOM');
                    setPieCatFilter(null);
                  }}
                  style={{
                    height: '44px',
                    width: '100%',
                    minWidth: 0,
                    padding: '0 8px',
                    borderRadius: '10px',
                    border: '2px solid #000',
                    background: 'var(--neo-canvas)',
                    fontSize: '16px',
                    fontWeight: 700,
                  }}
                />
              </label>
              <label style={{ display: 'flex', flexDirection: 'column', gap: '4px', fontSize: '11.5px', fontWeight: 700, minWidth: 0 }}>
                <span>Sampai tanggal</span>
                <input
                  type="date"
                  value={customEnd}
                  max={TODAY_ISO}
                  onChange={(e) => {
                    setCustomEnd(e.target.value);
                    setChartPreset('CUSTOM');
                    setPieCatFilter(null);
                  }}
                  style={{
                    height: '44px',
                    width: '100%',
                    minWidth: 0,
                    padding: '0 8px',
                    borderRadius: '10px',
                    border: '2px solid #000',
                    background: 'var(--neo-canvas)',
                    fontSize: '16px',
                    fontWeight: 700,
                  }}
                />
              </label>
            </div>
          </NeoCard>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            <NeoCard variant="violet" padding="12px" style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
              <span style={{ fontSize: '11.5px', fontWeight: 800 }}>Total Pengeluaran</span>
              <strong className="tabular-nums" style={{ fontSize: getBalanceFontSize(totalOut, 'stat'), fontWeight: 900, wordBreak: 'break-word' }}>
                {formatRp(totalOut)}
              </strong>
              <span style={{ fontSize: '11px', fontWeight: 700 }}>{rangedOutflows.length} transaksi</span>
            </NeoCard>
            <NeoCard variant="surface" padding="12px" style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
              <span style={{ fontSize: '11.5px', fontWeight: 700, color: 'var(--neo-muted)' }}>Rata-Rata Pengeluaran</span>
              <strong className="tabular-nums" style={{ fontSize: getBalanceFontSize(avgSpending.value, 'stat'), fontWeight: 900, wordBreak: 'break-word' }}>
                {formatRp(avgSpending.value)}
              </strong>
              <span style={{ fontSize: '11px', fontWeight: 700, color: 'var(--neo-muted)' }}>{avgSpending.unitLabel}</span>
            </NeoCard>
          </div>

          <NeoCard variant="surface" padding="16px" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
              <strong style={{ fontSize: '14px', fontWeight: 900 }}>Proporsi Kategori</strong>
              {pieCatFilter && (
                <NeoButton variant="secondary" size="sm" fullWidth={false} onClick={() => setPieCatFilter(null)}>
                  Semua
                </NeoButton>
              )}
            </div>
            <NeoPieChart
              data={pieData}
              total={totalOut}
              selectedCategory={pieCatFilter}
              onSelectCategory={setPieCatFilter}
            />
            {pieData.length === 0 ? (
              <div style={{ textAlign: 'center', fontSize: '12px', fontWeight: 700, color: 'var(--neo-muted)' }}>
                Tidak ada transaksi keluar pada rentang waktu yang Anda pilih.
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {pieData.map((d) => {
                  const isActive = pieCatFilter === d.category;
                  return (
                    <button
                      key={d.category}
                      type="button"
                      onClick={() => setPieCatFilter(isActive ? null : d.category)}
                      className="neo-pressable"
                      style={{
                        width: '100%',
                        padding: '8px 10px',
                        borderRadius: '12px',
                        border: isActive ? '2px solid #000' : '2px solid transparent',
                        background: isActive ? 'var(--neo-canvas)' : 'transparent',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '6px',
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px', width: '100%' }}>
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', fontSize: '12.5px', fontWeight: 800 }}>
                          <span
                            style={{
                              width: '12px',
                              height: '12px',
                              borderRadius: '4px',
                              border: '2px solid #000',
                              background: d.color,
                              flexShrink: 0,
                            }}
                          />
                          <span>{d.category} ({d.count})</span>
                        </span>
                        <strong className="tabular-nums" style={{ fontSize: '12.5px', fontWeight: 900 }}>
                          {formatRp(d.amount)} • {d.pct}%
                        </strong>
                      </div>
                      <NeoProgressBar
                        value={d.pct}
                        label={`${d.category} ${d.pct}%`}
                        fillColor={d.color}
                        height={10}
                      />
                    </button>
                  );
                })}
              </div>
            )}
          </NeoCard>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <strong style={{ fontSize: '13.5px', fontWeight: 900 }}>
              Rincian Pengeluaran {pieCatFilter ? `• ${pieCatFilter}` : ''} ({displayedList.length})
            </strong>
            {displayedList.map((tx) => (
              <NeoCard
                key={tx.id}
                variant="surface"
                padding="12px"
                onClick={() => {
                  setActiveTxId(tx.id);
                  go('B4');
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '10px' }}>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div className="truncate" style={{ fontSize: '13px', fontWeight: 800 }}>{tx.title}</div>
                    <div className="truncate" style={{ fontSize: '11.5px', fontWeight: 600, color: 'var(--neo-muted)' }}>
                      {tx.timeLabel} • {tx.category}
                    </div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexShrink: 0 }}>
                    <strong className="tabular-nums" style={{ fontSize: '13px', fontWeight: 900 }}>
                      -{formatRp(tx.amount)}
                    </strong>
                    <ChevronRight size={15} strokeWidth={2.75} />
                  </div>
                </div>
              </NeoCard>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // B9 Pengaturan Limit (Local Draft State + Sticky Dock CTA)
  return (
    <div className="neo-screen">
      <NeoHeader
        title="Pengaturan Limit"
        subtitle={`Atur batas & aturan untuk ${child.name}`}
        rightSlot={isLimitsDirty ? <NeoBadge color="yellow">Belum disimpan</NeoBadge> : undefined}
      />
      <div className="neo-scroll-body">
        <ChildSwitcher />

        <NeoCard variant="surface" padding="16px" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <strong style={{ fontSize: '13.5px', fontWeight: 900 }}>Limit Pengeluaran</strong>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
            <span style={{ fontSize: '12.5px', fontWeight: 700 }}>Harian</span>
            <NeoStepper
              label="Limit pengeluaran harian"
              value={draftLimits.daily}
              step={25000}
              min={25000}
              max={500000}
              onChange={(v) => patchDraft({ daily: v })}
            />
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
            <span style={{ fontSize: '12.5px', fontWeight: 700 }}>Bulanan</span>
            <NeoStepper
              label="Limit pengeluaran bulanan"
              value={draftLimits.monthly}
              step={250000}
              min={500000}
              max={5000000}
              onChange={(v) => patchDraft({ monthly: v })}
            />
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
            <span style={{ fontSize: '12.5px', fontWeight: 700 }}>Per transaksi</span>
            <NeoStepper
              label="Limit per transaksi"
              value={draftLimits.perTx}
              step={50000}
              min={50000}
              max={1000000}
              onChange={(v) => patchDraft({ perTx: v })}
            />
          </div>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              padding: '8px 12px',
              borderRadius: '12px',
              border: '2px solid #000',
              background: 'var(--neo-mint)',
              fontSize: '11.5px',
              fontWeight: 700,
            }}
          >
            <Info size={16} strokeWidth={2.5} style={{ flexShrink: 0 }} />
            <span>Transaksi di atas limit per transaksi memerlukan persetujuan Anda.</span>
          </div>
        </NeoCard>

        <NeoCard variant="surface" padding="16px" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <strong style={{ fontSize: '13.5px', fontWeight: 900 }}>Uang Saku Rutin</strong>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
            <span style={{ fontSize: '12.5px', fontWeight: 700 }}>Nominal</span>
            <NeoStepper
              label="Nominal uang saku rutin"
              value={draftLimits.routineAmount}
              step={100000}
              min={100000}
              max={1500000}
              onChange={(v) => patchDraft({ routineAmount: v })}
            />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <span style={{ fontSize: '12px', fontWeight: 700 }}>Jadwal</span>
            <NeoQuickChips<ChildLimits['routineSchedule']>
              compact
              ariaLabel="Jadwal pengiriman uang saku rutin"
              options={[
                { label: 'Setiap Senin', value: 'Setiap Senin' },
                { label: 'Setiap Jumat', value: 'Setiap Jumat' },
                { label: 'Tanggal 1', value: 'Tanggal 1' },
              ]}
              selected={draftLimits.routineSchedule}
              onSelect={(v) => patchDraft({ routineSchedule: v })}
            />
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
            <span style={{ fontSize: '12.5px', fontWeight: 700 }}>Kirim otomatis</span>
            <NeoToggle
              checked={draftLimits.routineAuto}
              onChange={() => patchDraft({ routineAuto: !draftLimits.routineAuto })}
              ariaLabel="Kirim otomatis"
            />
          </div>
        </NeoCard>

        <NeoCard variant="surface" padding="16px" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <strong style={{ fontSize: '13.5px', fontWeight: 900 }}>Aturan & Notifikasi</strong>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
            <span style={{ fontSize: '12.5px', fontWeight: 700 }}>Wajib unggah struk</span>
            <NeoToggle
              checked={draftLimits.requireReceipt}
              onChange={() => patchDraft({ requireReceipt: !draftLimits.requireReceipt })}
              ariaLabel="Wajib unggah struk"
            />
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
            <span style={{ fontSize: '12.5px', fontWeight: 700 }}>Notifikasi tiap transaksi</span>
            <NeoToggle
              checked={draftLimits.notifyEveryTx}
              onChange={() => patchDraft({ notifyEveryTx: !draftLimits.notifyEveryTx })}
              ariaLabel="Notifikasi tiap transaksi"
            />
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
            <span style={{ fontSize: '12.5px', fontWeight: 700 }}>Blokir jika struk telat 24 jam</span>
            <NeoToggle
              checked={draftLimits.blockLateReceipt}
              onChange={() => patchDraft({ blockLateReceipt: !draftLimits.blockLateReceipt })}
              ariaLabel="Blokir jika struk telat 24 jam"
            />
          </div>
        </NeoCard>
      </div>

      {/* Sticky Action Dock Above Bottom Navigation */}
      <div className="neo-foot-dock" style={{ paddingBottom: '10px' }}>
        <NeoButton
          variant="primary"
          disabled={!isLimitsDirty}
          icon={<Check size={16} strokeWidth={3} />}
          onClick={() => {
            updateLimits(selectedChildId, draftLimits);
            showToast(`Perubahan aturan ${child.name} berhasil disimpan!`);
          }}
        >
          {isLimitsDirty ? `Simpan Perubahan (${child.name})` : 'Semua Aturan Tersimpan'}
        </NeoButton>
      </div>
      <NeoBottomNav role="ortu" current="B9" />
    </div>
  );
};
