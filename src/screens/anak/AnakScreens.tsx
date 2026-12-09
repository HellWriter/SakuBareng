import React, { useState } from 'react';
import {
  AlertTriangle,
  ArrowDownLeft,
  ArrowUpRight,
  Camera,
  Check,
  ChevronRight,
  CreditCard,
  Landmark,
  Lock,
  LogOut,
  Plus,
  PlusCircle,
  QrCode,
  Receipt,
  Send,
  ShieldCheck,
  Target,
  Upload,
  Wallet,
} from 'lucide-react';
import {
  NeoBadge,
  NeoBottomNav,
  NeoButton,
  NeoCard,
  NeoCurrencyInput,
  NeoHeader,
  NeoInput,
  NeoPieChart,
  NeoProgressBar,
  NeoQuickChips,
  NeoSpendingChartCard,
  NeoSplitBadge,
  NeoStarburst,
  NeoTextarea,
  NeoToggle,
  TIME_RANGE_OPTIONS,
  filterOutflowsByRange,
  summarizeCategories,
} from '../../components/neo';
import { useApp } from '../../state/AppContext';
import { TODAY_ISO, formatRb, formatRp } from '../../state/mockData';
import { ChildId, RequestCategory, TimeRangePreset, TxCategory } from '../../types/sakubareng';

export const AnakScreens: React.FC = () => {
  const {
    screen,
    go,
    showToast,
    family,
    childrenMap,
    activeAnakId,
    transactions,
    goals,
    requests,
    paymentMethods,
    activeTxId,
    setActiveTxId,
    activeGoalId,
    setActiveGoalId,
    lastAction,
    setReceiptModalTxId,
    setLogoutConfirmOpen,
    validateOutflow,
    payQris,
    sendTransfer,
    sendBankTransfer,
    setDefaultPaymentMethod,
    uploadReceipt,
    depositGoal,
    createGoal,
    submitMoneyRequest,
    toggleAnakSetting,
  } = useApp();

  const child = childrenMap[activeAnakId];
  const childTxs = transactions.filter((t) => t.childId === activeAnakId);
  const childGoals = goals.filter((g) => g.childId === activeAnakId);
  const childReqs = requests.filter((r) => r.childId === activeAnakId);
  const missingReceiptTxs = childTxs.filter((t) => t.amount < 0 && !t.hasReceipt);

  const [historyFilter, setHistoryFilter] = useState<'Semua' | 'Masuk' | 'Keluar' | 'Belum ada struk'>('Semua');
  const [receiptPhotoReady, setReceiptPhotoReady] = useState(false);

  const [qrisAmount, setQrisAmount] = useState(18000);
  const [tfRecipient, setTfRecipient] = useState<'ortu' | 'adik'>('adik');
  const [tfMode, setTfMode] = useState<'keluarga' | 'bank'>('keluarga');
  const [bankName, setBankName] = useState('BCA');
  const [bankAccNo, setBankAccNo] = useState('5270812345');
  const [bankRecipient, setBankRecipient] = useState('Budi Santoso');
  const [bankVerified, setBankVerified] = useState(true);
  const [tfAmount, setTfAmount] = useState(25000);
  const [tfNote, setTfNote] = useState('Jajan bareng');
  const [depositAmount, setDepositAmount] = useState(100000);
  const [newGoalTitle, setNewGoalTitle] = useState('Kamera Mirrorless');
  const [newGoalTarget, setNewGoalTarget] = useState(4500000);
  const [newGoalDate, setNewGoalDate] = useState('Agustus 2027');
  const [newGoalInit, setNewGoalInit] = useState(0);
  const [reqAmount, setReqAmount] = useState(150000);
  const [reqReason, setReqReason] = useState('Beli buku Basis Data dan biaya print laporan');
  const [reqCategory, setReqCategory] = useState<RequestCategory>('Pendidikan');
  const [reqPhoto, setReqPhoto] = useState(false);

  const [chartPreset, setChartPreset] = useState<TimeRangePreset>('1W');
  const [customStart, setCustomStart] = useState('2026-11-15');
  const [customEnd, setCustomEnd] = useState(TODAY_ISO);
  const [pieCatFilter, setPieCatFilter] = useState<TxCategory | null>(null);

  const handleTxTap = (txId: string, isOutflow: boolean, hasReceipt: boolean) => {
    if (isOutflow && !hasReceipt) {
      setActiveTxId(txId);
      setReceiptPhotoReady(false);
      go('A3');
    } else {
      setReceiptModalTxId(txId);
    }
  };

  if (screen === 'A1') {
    const dailyPct = Math.min(100, Math.round((child.spentToday / child.limits.daily) * 100));
    const topGoal = childGoals[0];
    const topGoalPct = topGoal ? Math.min(100, Math.round((topGoal.current / topGoal.target) * 100)) : 0;

    return (
      <div className="neo-screen">
        <div className="neo-topbar">
          <div style={{ minWidth: 0 }}>
            <h1 className="truncate" style={{ margin: 0, fontSize: '20px', fontWeight: 900, letterSpacing: '-0.03em' }}>
              Halo, {child.name}
            </h1>
            <div className="truncate" style={{ fontSize: '12px', fontWeight: 600, color: 'var(--neo-muted)', marginTop: '2px' }}>
              {family.familyName} • {child.level}
            </div>
          </div>
          <button
            type="button"
            aria-label="Buka Profil Kamu"
            onClick={() => go('A4')}
            className="neo-pressable"
            style={{
              width: '44px',
              height: '44px',
              borderRadius: '12px',
              border: 'var(--border-ctl)',
              background: 'var(--neo-mint)',
              display: 'grid',
              placeItems: 'center',
              fontSize: '17px',
              fontWeight: 900,
              flexShrink: 0,
            }}
          >
            {child.name[0]}
          </button>
        </div>

        <div className="neo-scroll-body">
          {/* Hero Balance Card */}
          <NeoCard variant="lime" hero padding="16px">
            <div style={{ fontSize: '11.5px', fontWeight: 800, letterSpacing: '0.03em', textTransform: 'uppercase' }}>
              Saldo Uang Saku Kamu
            </div>
            <div
              className="tabular-nums truncate"
              style={{
                fontSize: child.saldo >= 10_000_000 ? '24px' : '28px',
                fontWeight: 900,
                letterSpacing: '-0.03em',
                lineHeight: 1.15,
                margin: '4px 0 12px',
              }}
            >
              {formatRp(child.saldo)}
            </div>
            <div
              className="tabular-nums"
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                gap: '8px',
                fontSize: '11.5px',
                fontWeight: 800,
                marginBottom: '6px',
              }}
            >
              <span>Terpakai {formatRp(child.spentToday)}</span>
              <span>Limit {formatRp(child.limits.daily)}</span>
            </div>
            <NeoProgressBar
              value={dailyPct}
              label={`Pemakaian limit harian ${dailyPct}%`}
              fillColor={dailyPct > 85 ? 'var(--neo-orange)' : 'var(--neo-ink)'}
            />
          </NeoCard>

          {/* 4 Quick Actions (>=48x48dp circular touch targets) */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '8px' }}>
            {[
              { label: 'Transfer', bg: 'var(--neo-magenta)', icon: <Send size={20} strokeWidth={2.5} />, to: 'A7' as const },
              { label: 'Bayar QRIS', bg: 'var(--neo-mint)', icon: <QrCode size={20} strokeWidth={2.5} />, to: 'A5' as const },
              { label: 'Tabungan', bg: 'var(--neo-violet)', icon: <Target size={20} strokeWidth={2.5} />, to: 'A9' as const },
              { label: 'Minta Uang', bg: 'var(--neo-yellow)', icon: <PlusCircle size={20} strokeWidth={2.5} />, to: 'A12' as const },
            ].map((act) => (
              <button
                key={act.label}
                type="button"
                onClick={() => go(act.to)}
                className="neo-pressable"
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '2px 0',
                }}
              >
                <span
                  style={{
                    width: '48px',
                    height: '48px',
                    borderRadius: '50%',
                    border: 'var(--border-card)',
                    background: act.bg,
                    display: 'grid',
                    placeItems: 'center',
                  }}
                >
                  {act.icon}
                </span>
                <span style={{ fontSize: '11.5px', fontWeight: 800, textAlign: 'center', whiteSpace: 'nowrap' }}>
                  {act.label}
                </span>
              </button>
            ))}
          </div>

          {/* GoalCard with Overflow Protection & Click Chevron Affordance */}
          {topGoal && (
            <NeoCard
              variant="surface"
              onClick={() => {
                setActiveGoalId(topGoal.id);
                go('A10');
              }}
              padding="16px"
              style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
                <strong
                  className="truncate"
                  title={topGoal.title}
                  style={{ fontSize: '13.5px', fontWeight: 900, minWidth: 0, flex: 1 }}
                >
                  Tabungan: {topGoal.title}
                </strong>
                <div style={{ display: 'flex', alignItems: 'center', gap: '4px', flexShrink: 0 }}>
                  <NeoSplitBadge left={`${topGoalPct}%`} right={topGoal.targetDate} color="violet" />
                  <ChevronRight size={16} strokeWidth={2.75} />
                </div>
              </div>
              <NeoProgressBar
                value={topGoalPct}
                label={`Progres tabungan ${topGoal.title} ${topGoalPct}%`}
                fillColor="var(--neo-violet)"
              />
              <div className="tabular-nums" style={{ fontSize: '12px', fontWeight: 700, color: 'var(--neo-muted)' }}>
                {formatRp(topGoal.current)} dari {formatRp(topGoal.target)}
              </div>
            </NeoCard>
          )}

          {/* Multi-Range Spending Chart Card */}
          <NeoSpendingChartCard
            transactions={transactions}
            childId={activeAnakId}
            title="Grafik Pengeluaran Kamu"
            badgeText={child.name}
            preset={chartPreset}
            onPresetChange={setChartPreset}
            customStart={customStart}
            customEnd={customEnd}
            onCustomStartChange={setCustomStart}
            onCustomEndChange={setCustomEnd}
            onOpenAnalytics={() => {
              setPieCatFilter(null);
              go('A14');
            }}
          />

          {/* Transaksi Terbaru Header with 44px touch target link */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', minHeight: '36px' }}>
            <h2 style={{ margin: 0, fontSize: '15px', fontWeight: 900 }}>Transaksi Terbaru</h2>
            <button
              type="button"
              onClick={() => go('A2')}
              className="neo-pressable neo-hit-44"
              style={{
                fontSize: '12.5px',
                fontWeight: 800,
                textDecoration: 'underline',
                padding: '6px 4px',
              }}
            >
              Lihat semua
            </button>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {childTxs.slice(0, 2).map((tx) => {
              const isIn = tx.amount > 0;
              return (
                <NeoCard
                  key={tx.id}
                  variant="surface"
                  padding="12px"
                  onClick={() => handleTxTap(tx.id, tx.amount < 0, tx.hasReceipt)}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <span
                      style={{
                        width: '40px',
                        height: '40px',
                        borderRadius: '12px',
                        border: 'var(--border-ctl)',
                        background: isIn ? 'var(--neo-lime)' : tx.hasReceipt ? 'var(--neo-grey)' : 'var(--neo-yellow)',
                        display: 'grid',
                        placeItems: 'center',
                        flexShrink: 0,
                      }}
                    >
                      {isIn ? <ArrowDownLeft size={18} strokeWidth={2.5} /> : <ArrowUpRight size={18} strokeWidth={2.5} />}
                    </span>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div className="truncate" style={{ fontSize: '13.5px', fontWeight: 800 }}>
                        {tx.title}
                      </div>
                      <div className="truncate" style={{ fontSize: '11.5px', fontWeight: 600, color: 'var(--neo-muted)' }}>
                        {tx.timeLabel}
                      </div>
                    </div>
                    <div style={{ textAlign: 'right', display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '4px', flexShrink: 0 }}>
                      <span className="tabular-nums" style={{ fontSize: '13.5px', fontWeight: 900, whiteSpace: 'nowrap' }}>
                        {isIn ? '+' : '-'}{formatRp(tx.amount)}
                      </span>
                      {tx.amount < 0 && (
                        <NeoBadge color={tx.hasReceipt ? 'lime' : 'yellow'}>
                          {tx.hasReceipt ? 'Struk terlampir' : 'Belum ada struk'}
                        </NeoBadge>
                      )}
                    </div>
                    <ChevronRight size={16} strokeWidth={2.5} style={{ flexShrink: 0 }} />
                  </div>
                </NeoCard>
              );
            })}
          </div>
        </div>

        <NeoBottomNav role="anak" current="A1" />
      </div>
    );
  }

  if (screen === 'A2') {
    const filtered = childTxs.filter((t) => {
      if (historyFilter === 'Masuk') return t.amount > 0;
      if (historyFilter === 'Keluar') return t.amount < 0;
      if (historyFilter === 'Belum ada struk') return t.amount < 0 && !t.hasReceipt;
      return true;
    });

    return (
      <div className="neo-screen">
        {/* Root Tab Header: no redundant Back button */}
        <NeoHeader title="Riwayat Transaksi" subtitle={`Saldo kamu ${formatRp(child.saldo)}`} />
        <div className="neo-scroll-body">
          <NeoQuickChips
            compact
            ariaLabel="Filter riwayat transaksi"
            options={[
              { label: 'Semua', value: 'Semua' },
              { label: 'Masuk', value: 'Masuk' },
              { label: 'Keluar', value: 'Keluar' },
              { label: `Belum ada struk (${missingReceiptTxs.length})`, value: 'Belum ada struk' },
            ]}
            selected={historyFilter}
            onSelect={setHistoryFilter}
          />

          {missingReceiptTxs.length > 0 && (
            <NeoCard variant="yellow" padding="12px">
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Camera size={18} strokeWidth={2.5} style={{ flexShrink: 0 }} />
                <span style={{ fontSize: '12px', fontWeight: 800, lineHeight: 1.4 }}>
                  {missingReceiptTxs.length} transaksi kamu belum ada struk. Ketuk item untuk unggah struk maksimal 24 jam.
                </span>
              </div>
            </NeoCard>
          )}

          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {filtered.length === 0 ? (
              <NeoCard variant="surface" padding="16px" style={{ textAlign: 'center' }}>
                <strong style={{ fontSize: '13.5px', fontWeight: 800 }}>Tidak ada transaksi pada filter ini.</strong>
              </NeoCard>
            ) : (
              filtered.map((tx) => {
                const isIn = tx.amount > 0;
                return (
                  <NeoCard
                    key={tx.id}
                    variant="surface"
                    padding="12px"
                    onClick={() => handleTxTap(tx.id, tx.amount < 0, tx.hasReceipt)}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <span
                        style={{
                          width: '40px',
                          height: '40px',
                          borderRadius: '12px',
                          border: 'var(--border-ctl)',
                          background: isIn ? 'var(--neo-lime)' : tx.hasReceipt ? 'var(--neo-grey)' : 'var(--neo-yellow)',
                          display: 'grid',
                          placeItems: 'center',
                          flexShrink: 0,
                        }}
                      >
                        <Receipt size={18} strokeWidth={2.5} />
                      </span>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div className="truncate" style={{ fontSize: '13.5px', fontWeight: 800 }}>
                          {tx.title}
                        </div>
                        <div className="truncate" style={{ fontSize: '11.5px', fontWeight: 600, color: 'var(--neo-muted)' }}>
                          {tx.subtitle}
                        </div>
                      </div>
                      <div style={{ textAlign: 'right', display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '4px', flexShrink: 0 }}>
                        <span className="tabular-nums" style={{ fontSize: '13.5px', fontWeight: 900, whiteSpace: 'nowrap' }}>
                          {isIn ? '+' : '-'}{formatRp(tx.amount)}
                        </span>
                        {tx.amount < 0 && (
                          <NeoBadge color={tx.hasReceipt ? 'lime' : 'yellow'}>
                            {tx.hasReceipt ? 'Struk terlampir' : 'Belum ada struk'}
                          </NeoBadge>
                        )}
                      </div>
                      <ChevronRight size={16} strokeWidth={2.5} style={{ flexShrink: 0 }} />
                    </div>
                  </NeoCard>
                );
              })
            )}
          </div>
        </div>
        <NeoBottomNav role="anak" current="A2" />
      </div>
    );
  }

  if (screen === 'A3') {
    const tx = childTxs.find((t) => t.id === activeTxId) || missingReceiptTxs[0] || childTxs[0];
    return (
      <div className="neo-screen">
        <NeoHeader title="Unggah Struk" subtitle="Bukti belanja wajib maksimal 24 jam" backTo="A2" />
        <div className="neo-scroll-body">
          <NeoCard variant="surface" padding="16px">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <NeoBadge color="yellow">Belum ada struk</NeoBadge>
              <span style={{ fontSize: '12px', fontWeight: 700, color: 'var(--neo-muted)' }}>{tx.timeLabel}</span>
            </div>
            <div className="tabular-nums" style={{ fontSize: '28px', fontWeight: 900, margin: '8px 0 4px' }}>
              -{formatRp(tx.amount)}
            </div>
            <div style={{ fontSize: '14px', fontWeight: 800 }}>{tx.title}</div>
          </NeoCard>

          <NeoCard
            variant={receiptPhotoReady ? 'lime' : 'grey'}
            padding="24px 16px"
            style={{
              textAlign: 'center',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '8px',
              borderStyle: receiptPhotoReady ? 'solid' : 'dashed',
            }}
          >
            {receiptPhotoReady ? <Check size={32} strokeWidth={3} /> : <Camera size={32} strokeWidth={2.5} />}
            <strong style={{ fontSize: '14px', fontWeight: 900 }}>
              {receiptPhotoReady ? 'Foto Struk Siap Kamu Unggah!' : 'Foto struk belum dipilih'}
            </strong>
            <span style={{ fontSize: '12px', fontWeight: 600, color: 'var(--neo-muted)' }}>
              Pastikan nominal & nama merchant terbaca jelas
            </span>
          </NeoCard>

          <NeoButton
            variant="secondary"
            icon={<Camera size={18} strokeWidth={2.5} />}
            onClick={() => {
              setReceiptPhotoReady(true);
              showToast('Foto struk berhasil dipilih');
            }}
          >
            {receiptPhotoReady ? 'Ganti Foto Struk' : 'Ambil Foto Struk'}
          </NeoButton>
        </div>
        <div className="neo-foot-dock">
          <NeoButton
            variant="primary"
            disabled={!receiptPhotoReady}
            icon={<Upload size={18} strokeWidth={2.5} />}
            onClick={() => uploadReceipt(tx.id)}
          >
            Unggah Struk
          </NeoButton>
        </div>
      </div>
    );
  }

  if (screen === 'A4') {
    return (
      <div className="neo-screen">
        {/* Consistent Root Tab Header */}
        <NeoHeader title="Profil Kamu" subtitle={`${family.familyName} • Kode ${family.familyCode}`} />
        <div className="neo-scroll-body">
          <NeoCard variant="surface" padding="16px" style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div
              style={{
                width: '56px',
                height: '56px',
                borderRadius: '16px',
                border: 'var(--border-hero)',
                background: 'var(--neo-mint)',
                display: 'grid',
                placeItems: 'center',
                fontSize: '24px',
                fontWeight: 900,
                flexShrink: 0,
              }}
            >
              {child.name[0]}
            </div>
            <div style={{ minWidth: 0, flex: 1 }}>
              <h2 className="truncate" style={{ margin: 0, fontSize: '19px', fontWeight: 900 }}>
                {child.name}
              </h2>
              <div className="truncate" style={{ fontSize: '12.5px', fontWeight: 600, color: 'var(--neo-muted)', marginTop: '2px' }}>
                {child.level} • {family.familyName}
              </div>
            </div>
            <NeoBadge color="lime">Aktif</NeoBadge>
          </NeoCard>

          <NeoCard
            variant="surface"
            padding="16px"
            onClick={() => go('A15')}
            style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px' }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', minWidth: 0 }}>
              <span
                style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '12px',
                  border: '2px solid #000',
                  background: 'var(--neo-mint)',
                  display: 'grid',
                  placeItems: 'center',
                  flexShrink: 0,
                }}
              >
                <CreditCard size={18} strokeWidth={2.5} />
              </span>
              <div style={{ minWidth: 0 }}>
                <strong className="truncate" style={{ display: 'block', fontSize: '14px', fontWeight: 900 }}>
                  Metode Pembayaran Kamu
                </strong>
                <div className="truncate" style={{ fontSize: '11.5px', fontWeight: 600, color: 'var(--neo-muted)' }}>
                  Saldo Uang Saku, QRIS & Transfer Bank
                </div>
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexShrink: 0 }}>
              <NeoBadge color="lime">Aktif</NeoBadge>
              <ChevronRight size={16} strokeWidth={2.75} />
            </div>
          </NeoCard>

          <NeoCard variant="surface" padding="16px" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <strong style={{ fontSize: '14px', fontWeight: 900 }}>Aturan dari {family.parentName}</strong>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12.5px' }}>
              <span style={{ color: 'var(--neo-muted)', fontWeight: 600 }}>Limit harian</span>
              <strong className="tabular-nums">{formatRp(child.limits.daily)}</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12.5px' }}>
              <span style={{ color: 'var(--neo-muted)', fontWeight: 600 }}>Limit bulanan</span>
              <strong className="tabular-nums">{formatRp(child.limits.monthly)}</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12.5px' }}>
              <span style={{ color: 'var(--neo-muted)', fontWeight: 600 }}>Batas per transaksi</span>
              <strong className="tabular-nums">{formatRp(child.limits.perTx)}</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '12.5px' }}>
              <span style={{ color: 'var(--neo-muted)', fontWeight: 600 }}>Wajib unggah struk</span>
              <NeoBadge color={child.limits.requireReceipt ? 'lime' : 'grey'}>
                {child.limits.requireReceipt ? 'Aktif' : 'Nonaktif'}
              </NeoBadge>
            </div>
          </NeoCard>

          <NeoCard variant="surface" padding="16px" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <strong style={{ fontSize: '14px', fontWeight: 900 }}>Pengaturan Notifikasi Kamu</strong>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
              <span style={{ fontSize: '13px', fontWeight: 700 }}>Pengingat unggah struk</span>
              <NeoToggle
                checked={child.remindReceipt}
                onChange={() => toggleAnakSetting(activeAnakId, 'remindReceipt')}
                ariaLabel="Pengingat unggah struk"
              />
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
              <span style={{ fontSize: '13px', fontWeight: 700 }}>Peringatan sisa limit menipis</span>
              <NeoToggle
                checked={child.remindLimitLow}
                onChange={() => toggleAnakSetting(activeAnakId, 'remindLimitLow')}
                ariaLabel="Peringatan sisa limit menipis"
              />
            </div>
          </NeoCard>

          <NeoButton
            variant="danger"
            icon={<LogOut size={17} strokeWidth={2.5} />}
            onClick={() => setLogoutConfirmOpen(true)}
          >
            Keluar dari Akun
          </NeoButton>
        </div>
        <NeoBottomNav role="anak" current="A4" />
      </div>
    );
  }

  if (screen === 'A5') {
    const remainingDaily = Math.max(0, child.limits.daily - child.spentToday);
    const validationErr = !child.limits.allowQris
      ? `Pembayaran QRIS dinonaktifkan oleh ${family.parentName}.`
      : validateOutflow(qrisAmount);

    return (
      <div className="neo-screen">
        <NeoHeader
          title="Bayar QRIS"
          subtitle="Pindai & masukkan nominal tagihan"
          backTo="A1"
          rightSlot={<NeoSplitBadge left="QRIS" right="STATIS" color="mint" />}
        />
        <div className="neo-scroll-body">
          <div className="neo-scanner-box">
            <div className="neo-viewfinder">
              <span className="neo-vf-corner tl" />
              <span className="neo-vf-corner tr" />
              <span className="neo-vf-corner bl" />
              <span className="neo-vf-corner br" />
              <QrCode size={52} strokeWidth={1.8} color="#BEFF6C" />
            </div>
            <span style={{ fontSize: '12px', fontWeight: 700, color: '#E4E4E7' }}>
              Arahkan kamera ke kode QRIS merchant
            </span>
          </div>

          <NeoCard variant="surface" padding="16px" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
              <strong style={{ fontSize: '14px', fontWeight: 900 }}>Detail Pembayaran</strong>
              <NeoBadge color="lime">Terverifikasi</NeoBadge>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12.5px' }}>
              <span style={{ fontWeight: 600, color: 'var(--neo-muted)' }}>Merchant</span>
              <strong>Kantin Kampus Amikom</strong>
            </div>

            <NeoCurrencyInput
              label="Nominal Tagihan"
              rightTag={`Saldo ${formatRb(child.saldo)}`}
              value={qrisAmount}
              onChange={setQrisAmount}
              accentBg={validationErr ? '#FFE4D9' : 'var(--neo-canvas)'}
            />

            <NeoQuickChips
              compact
              ariaLabel="Pilihan cepat nominal QRIS"
              options={[
                { label: 'Rp 15rb', value: 15000 },
                { label: 'Rp 18rb', value: 18000 },
                { label: 'Rp 25rb', value: 25000 },
                { label: 'Rp 50rb', value: 50000 },
              ]}
              selected={qrisAmount}
              onSelect={setQrisAmount}
            />

            {validationErr && (
              <div
                role="alert"
                style={{
                  padding: '8px 12px',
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
                <AlertTriangle size={15} strokeWidth={2.5} style={{ flexShrink: 0 }} />
                <span>{validationErr}</span>
              </div>
            )}

            <hr className="neo-divider" />
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12.5px' }}>
              <span style={{ fontWeight: 600, color: 'var(--neo-muted)' }}>Sisa limit hari ini</span>
              <strong className="tabular-nums">{formatRp(remainingDaily)}</strong>
            </div>
          </NeoCard>
        </div>

        <div className="neo-foot-dock">
          <NeoButton
            variant="primary"
            disabled={Boolean(validationErr)}
            icon={<Check size={18} strokeWidth={3} />}
            onClick={() => payQris('Kantin Kampus Amikom', qrisAmount)}
          >
            Bayar {formatRp(qrisAmount)}
          </NeoButton>
        </div>
      </div>
    );
  }

  if (screen === 'A6' || screen === 'A8' || screen === 'A13') {
    const summary = lastAction || {
      title: 'Berhasil!',
      subtitle: 'Transaksi kamu selesai dan tercatat di Riwayat.',
      rows: [],
      primaryBack: 'A1' as const,
      primaryLabel: 'Kembali ke Beranda',
    };
    return (
      <div className="neo-screen">
        <div className="neo-scroll-body" style={{ justifyContent: 'center', paddingTop: '20px' }}>
          <div style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <NeoStarburst size={96} />
            <h1 style={{ margin: 0, fontSize: '24px', fontWeight: 900, letterSpacing: '-0.03em' }}>
              {summary.title}
            </h1>
            <p style={{ margin: 0, fontSize: '13px', fontWeight: 600, color: 'var(--neo-muted)', lineHeight: 1.45 }}>
              {summary.subtitle}
            </p>
          </div>

          <NeoCard variant="surface" padding="16px" style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '4px' }}>
            {summary.rows.map((r, i) => (
              <React.Fragment key={r.label}>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    gap: '12px',
                    fontSize: '12.5px',
                  }}
                >
                  <span style={{ fontWeight: 600, color: 'var(--neo-muted)' }}>{r.label}</span>
                  <strong className="tabular-nums" style={{ textAlign: 'right' }}>{r.value}</strong>
                </div>
                {i < summary.rows.length - 1 && <hr className="neo-divider" />}
              </React.Fragment>
            ))}
          </NeoCard>
        </div>
        <div className="neo-foot-dock">
          <NeoButton variant="primary" onClick={() => go(summary.primaryBack)}>
            {summary.primaryLabel || 'Kembali ke Beranda'}
          </NeoButton>
          {summary.secondaryGo && (
            <NeoButton variant="secondary" size="sm" onClick={() => go(summary.secondaryGo!.screen)}>
              {summary.secondaryGo.label}
            </NeoButton>
          )}
        </div>
      </div>
    );
  }

  if (screen === 'A7') {
    const BI_FAST_FEE = 2500;
    const remainingDaily = Math.max(0, child.limits.daily - child.spentToday);
    const otherChild: ChildId = activeAnakId === 'raka' ? 'nayla' : 'raka';
    const otherChildObj = childrenMap[otherChild];

    const cleanBankAcc = bankAccNo.replace(/\D/g, '');
    const bankBlockedMsg = !child.limits.allowBankTransfer
      ? `Transfer ke rekening bank dinonaktifkan oleh ${family.parentName}.`
      : null;
    const baseOutflowErr = validateOutflow(tfAmount);
    const bankFeeErr =
      tfMode === 'bank' && !baseOutflowErr && tfAmount + BI_FAST_FEE > child.saldo
        ? 'Saldo kamu tidak mencukupi untuk nominal + biaya BI-FAST Rp 2.500.'
        : null;
    const bankInputErr =
      tfMode === 'bank' && cleanBankAcc.length < 8
        ? 'Masukkan nomor rekening minimal 8 digit angka.'
        : tfMode === 'bank' && bankRecipient.trim().length < 2
          ? 'Masukkan nama penerima rekening.'
          : null;

    const validationErr =
      tfMode === 'bank'
        ? bankBlockedMsg || bankInputErr || baseOutflowErr || bankFeeErr
        : baseOutflowErr;

    const handleCheckBankAcc = () => {
      if (cleanBankAcc.length < 8) {
        setBankVerified(false);
        showToast('Nomor rekening minimal 8 digit.');
        return;
      }
      const directoryNames = ['Budi Santoso', 'Toko Buku Cerdas', 'Koperasi Kampus', 'Siti Aminah'];
      const chosen = bankRecipient.trim().length >= 2
        ? bankRecipient.trim()
        : directoryNames[cleanBankAcc.charCodeAt(cleanBankAcc.length - 1) % directoryNames.length];
      setBankRecipient(chosen);
      setBankVerified(true);
      showToast(`Rekening ${bankName} atas nama ${chosen} terverifikasi!`);
    };

    return (
      <div className="neo-screen">
        <NeoHeader title="Transfer" subtitle="Kirim ke keluarga atau rekening bank" backTo="A1" />
        <div className="neo-scroll-body">
          {/* Symmetrical Mode Switcher */}
          <div
            role="group"
            aria-label="Jenis tujuan transfer"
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
              { key: 'keluarga' as const, label: 'Sesama Keluarga' },
              { key: 'bank' as const, label: 'Rekening Bank' },
            ].map((tab) => {
              const active = tfMode === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setTfMode(tab.key)}
                  className="neo-pressable"
                  style={{
                    minHeight: '44px',
                    borderRadius: '10px',
                    border: active ? '2px solid #000000' : '2px solid transparent',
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

          {tfMode === 'keluarga' ? (
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              {[
                { key: 'ortu' as const, name: family.parentName, role: 'Orang Tua' },
                { key: 'adik' as const, name: otherChildObj.name, role: otherChildObj.level },
              ].map((p) => {
                const active = tfRecipient === p.key;
                return (
                  <NeoCard
                    key={p.key}
                    variant={active ? 'lime' : 'surface'}
                    padding="12px"
                    onClick={() => setTfRecipient(p.key)}
                    style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
                  >
                    <div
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
                      {p.name[0]}
                    </div>
                    <div style={{ minWidth: 0 }}>
                      <div className="truncate" style={{ fontSize: '13px', fontWeight: 900 }}>
                        {p.name}
                      </div>
                      <div style={{ fontSize: '11px', fontWeight: 700, color: 'var(--neo-muted)' }}>{p.role}</div>
                    </div>
                  </NeoCard>
                );
              })}
            </div>
          ) : (
            <NeoCard variant="surface" padding="16px" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
                <strong style={{ fontSize: '13.5px', fontWeight: 900 }}>Rekening Bank Tujuan</strong>
                {bankVerified && <NeoBadge color="lime">Rekening terverifikasi</NeoBadge>}
              </div>
              <NeoQuickChips
                compact
                ariaLabel="Pilih bank tujuan"
                options={[
                  { label: 'BCA', value: 'BCA' },
                  { label: 'Mandiri', value: 'Mandiri' },
                  { label: 'BRI', value: 'BRI' },
                  { label: 'BNI', value: 'BNI' },
                  { label: 'BSI', value: 'BSI' },
                  { label: 'SeaBank', value: 'SeaBank' },
                ]}
                selected={bankName}
                onSelect={(b) => {
                  setBankName(b);
                  setBankVerified(cleanBankAcc.length >= 8 && bankRecipient.trim().length >= 2);
                }}
              />
              <NeoInput
                label="Nomor Rekening Tujuan"
                inputMode="numeric"
                rightHint="Cek Rekening"
                onRightAction={handleCheckBankAcc}
                placeholder="Masukkan minimal 8 digit"
                value={bankAccNo}
                onChange={(e) => {
                  const digits = e.target.value.replace(/\D/g, '').slice(0, 16);
                  setBankAccNo(digits);
                  setBankVerified(false);
                }}
              />
              <NeoInput
                label="Nama Penerima"
                placeholder="Nama pemilik rekening"
                value={bankRecipient}
                onChange={(e) => setBankRecipient(e.target.value)}
              />
            </NeoCard>
          )}

          <NeoCurrencyInput
            label="Nominal Transfer"
            value={tfAmount}
            onChange={setTfAmount}
            accentBg={validationErr ? '#FFE4D9' : 'var(--neo-surface)'}
          />
          <NeoQuickChips
            compact
            ariaLabel="Pilihan cepat nominal transfer"
            options={
              tfMode === 'bank'
                ? [
                    { label: 'Rp 25rb', value: 25000 },
                    { label: 'Rp 50rb', value: 50000 },
                    { label: 'Rp 100rb', value: 100000 },
                    { label: 'Rp 200rb', value: 200000 },
                  ]
                : [
                    { label: 'Rp 10rb', value: 10000 },
                    { label: 'Rp 25rb', value: 25000 },
                    { label: 'Rp 50rb', value: 50000 },
                    { label: 'Rp 100rb', value: 100000 },
                  ]
            }
            selected={tfAmount}
            onSelect={setTfAmount}
          />
          <NeoInput label="Catatan Transfer" value={tfNote} onChange={(e) => setTfNote(e.target.value)} />

          {validationErr && (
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
              <span>{validationErr}</span>
            </div>
          )}

          <NeoCard variant="grey" padding="12px 16px" style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            {tfMode === 'bank' && (
              <>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12.5px' }}>
                  <span style={{ fontWeight: 600 }}>Biaya Admin BI-FAST</span>
                  <strong className="tabular-nums">{formatRp(BI_FAST_FEE)}</strong>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12.5px' }}>
                  <span style={{ fontWeight: 600 }}>Total Debet</span>
                  <strong className="tabular-nums">{formatRp(tfAmount + BI_FAST_FEE)}</strong>
                </div>
              </>
            )}
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12.5px' }}>
              <span style={{ fontWeight: 600 }}>Saldo kamu</span>
              <strong className="tabular-nums">{formatRp(child.saldo)}</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12.5px' }}>
              <span style={{ fontWeight: 600 }}>Sisa limit hari ini</span>
              <strong className="tabular-nums">{formatRp(remainingDaily)}</strong>
            </div>
          </NeoCard>
        </div>

        <div className="neo-foot-dock">
          <NeoButton
            variant="primary"
            disabled={Boolean(validationErr)}
            icon={<Send size={17} strokeWidth={2.5} />}
            onClick={() => {
              if (tfMode === 'bank') {
                sendBankTransfer(bankName, cleanBankAcc, bankRecipient, tfAmount, tfNote);
              } else {
                sendTransfer(
                  tfRecipient === 'ortu' ? family.parentName : otherChildObj.name,
                  tfRecipient === 'ortu' ? null : otherChild,
                  tfAmount,
                  tfNote
                );
              }
            }}
          >
            {tfMode === 'bank'
              ? `Kirim ke ${bankName} • ${formatRp(tfAmount)}`
              : `Kirim Transfer ${formatRp(tfAmount)}`}
          </NeoButton>
        </div>
      </div>
    );
  }

  if (screen === 'A9') {
    const totalSaved = childGoals.reduce((acc, g) => acc + g.current, 0);
    return (
      <div className="neo-screen">
        {/* Root Tab Header + Direct '+ Baru' CTA always above the fold */}
        <NeoHeader
          title="Tabungan Tujuan"
          subtitle={`${childGoals.length} target aktif kamu`}
          rightSlot={
            <NeoButton
              variant="lime"
              size="sm"
              fullWidth={false}
              icon={<Plus size={16} strokeWidth={2.75} />}
              onClick={() => go('A11')}
            >
              Tujuan
            </NeoButton>
          }
        />
        <div className="neo-scroll-body">
          <NeoCard variant="violet" hero padding="16px">
            <div style={{ fontSize: '11.5px', fontWeight: 800, textTransform: 'uppercase' }}>
              Total Tabungan Kamu
            </div>
            <div className="tabular-nums truncate" style={{ fontSize: '28px', fontWeight: 900, letterSpacing: '-0.03em', margin: '4px 0 8px' }}>
              {formatRp(totalSaved)}
            </div>
            <NeoBadge color="white">Dari {childGoals.length} tujuan aktif</NeoBadge>
          </NeoCard>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {childGoals.map((g) => {
              const pct = Math.min(100, Math.round((g.current / g.target) * 100));
              return (
                <NeoCard
                  key={g.id}
                  variant="surface"
                  padding="16px"
                  onClick={() => {
                    setActiveGoalId(g.id);
                    go('A10');
                  }}
                  style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
                    <strong className="truncate" title={g.title} style={{ fontSize: '14px', fontWeight: 900, minWidth: 0, flex: 1 }}>
                      {g.title}
                    </strong>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '4px', flexShrink: 0 }}>
                      <NeoSplitBadge left={`${pct}%`} right={g.targetDate} color={g.accent} />
                      <ChevronRight size={16} strokeWidth={2.75} />
                    </div>
                  </div>
                  <NeoProgressBar
                    value={pct}
                    label={`Progres ${g.title} ${pct}%`}
                    fillColor={`var(--neo-${g.accent})`}
                  />
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', fontWeight: 700, color: 'var(--neo-muted)' }} className="tabular-nums">
                    <span>{formatRp(g.current)}</span>
                    <span>Target {formatRp(g.target)}</span>
                  </div>
                </NeoCard>
              );
            })}
          </div>
        </div>
        <NeoBottomNav role="anak" current="A9" />
      </div>
    );
  }

  if (screen === 'A10') {
    const goal = childGoals.find((g) => g.id === activeGoalId) || childGoals[0];
    const nowPct = Math.min(100, Math.round((goal.current / goal.target) * 100));
    const afterPct = Math.min(100, Math.round(((goal.current + depositAmount) / goal.target) * 100));
    const invalidDeposit = depositAmount < 1000 || depositAmount > child.saldo;

    return (
      <div className="neo-screen">
        <NeoHeader title={`Setor: ${goal.title}`} subtitle={`Saldo kamu ${formatRp(child.saldo)}`} backTo="A9" />
        <div className="neo-scroll-body">
          <NeoCard variant="surface" padding="16px" style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '12.5px', fontWeight: 700 }}>Progres saat ini</span>
              <NeoBadge color="lime">{nowPct}%</NeoBadge>
            </div>
            <NeoProgressBar
              value={nowPct}
              label={`Progres ${goal.title} saat ini ${nowPct}%`}
              fillColor="var(--neo-violet)"
            />
            <div className="tabular-nums" style={{ fontSize: '12px', fontWeight: 700, color: 'var(--neo-muted)' }}>
              {formatRp(goal.current)} dari {formatRp(goal.target)}
            </div>
          </NeoCard>

          <NeoCurrencyInput
            label="Nominal Setoran"
            value={depositAmount}
            onChange={setDepositAmount}
            accentBg={invalidDeposit ? '#FFE4D9' : 'var(--neo-surface)'}
          />
          <NeoQuickChips
            compact
            ariaLabel="Pilihan cepat nominal setoran"
            options={[
              { label: 'Rp 50rb', value: 50000 },
              { label: 'Rp 100rb', value: 100000 },
              { label: 'Rp 250rb', value: 250000 },
              { label: 'Rp 500rb', value: 500000 },
            ]}
            selected={depositAmount}
            onSelect={setDepositAmount}
          />

          {depositAmount > child.saldo && (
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
              Nominal melebihi saldo uang saku kamu ({formatRp(child.saldo)}).
            </div>
          )}

          <NeoCard variant="lime" padding="12px 16px">
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12.5px', marginBottom: '6px' }}>
              <span style={{ fontWeight: 700 }}>Sumber dana</span>
              <strong>Saldo Uang Saku</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12.5px' }}>
              <span style={{ fontWeight: 700 }}>Proyeksi progres</span>
              <strong className="tabular-nums">{afterPct}%</strong>
            </div>
          </NeoCard>
        </div>
        <div className="neo-foot-dock">
          <NeoButton
            variant="primary"
            disabled={invalidDeposit}
            onClick={() => depositGoal(goal.id, depositAmount)}
          >
            Setor {formatRp(depositAmount)}
          </NeoButton>
        </div>
      </div>
    );
  }

  if (screen === 'A11') {
    const invalidGoal =
      newGoalTitle.trim().length < 2 || newGoalTarget < 10000 || newGoalInit > child.saldo;
    return (
      <div className="neo-screen">
        <NeoHeader title="Tujuan Baru" subtitle="Buat target tabungan baru kamu" backTo="A9" />
        <div className="neo-scroll-body">
          <NeoInput label="Nama Tujuan" value={newGoalTitle} onChange={(e) => setNewGoalTitle(e.target.value)} />
          <NeoCurrencyInput label="Target Nominal (min. Rp 10.000)" value={newGoalTarget} onChange={setNewGoalTarget} />
          <NeoInput label="Target Waktu" value={newGoalDate} onChange={(e) => setNewGoalDate(e.target.value)} />
          <NeoCurrencyInput
            label="Setoran Awal (opsional)"
            value={newGoalInit}
            onChange={setNewGoalInit}
            rightTag={`Saldo kamu ${formatRb(child.saldo)}`}
          />
        </div>
        <div className="neo-foot-dock">
          <NeoButton
            variant="primary"
            disabled={invalidGoal}
            onClick={() => createGoal(newGoalTitle, newGoalTarget, newGoalDate, newGoalInit)}
          >
            Simpan Tujuan
          </NeoButton>
        </div>
      </div>
    );
  }

  if (screen === 'A15') {
    const anakMethods = paymentMethods.filter((m) => m.owner === 'anak');
    const isMethodLive = (mId: string, defaultEnabled: boolean) => {
      if (mId === 'pm-anak-2') return child.limits.allowQris;
      if (mId === 'pm-anak-3') return child.limits.allowBankTransfer;
      return defaultEnabled;
    };

    return (
      <div className="neo-screen">
        <NeoHeader
          title="Metode Pembayaran"
          subtitle="Sumber dana & kanal transaksi kamu"
          backTo="A4"
        />
        <div className="neo-scroll-body">
          <NeoCard variant="lime" padding="16px" style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <span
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
              <ShieldCheck size={20} strokeWidth={2.5} />
            </span>
            <div style={{ minWidth: 0 }}>
              <strong style={{ display: 'block', fontSize: '13.5px', fontWeight: 900 }}>
                Terkoneksi ke Pengawasan {family.parentName}
              </strong>
              <div style={{ fontSize: '11.5px', fontWeight: 700 }}>
                Limit harian {formatRp(child.limits.daily)} • Per transaksi {formatRp(child.limits.perTx)}
              </div>
            </div>
          </NeoCard>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {anakMethods.map((m) => {
              const liveEnabled = isMethodLive(m.id, m.enabled);
              const canSetDefault = liveEnabled && (m.type === 'wallet' || m.type === 'qris');
              return (
                <NeoCard
                  key={m.id}
                  variant={m.isDefault ? 'mint' : 'surface'}
                  padding="16px"
                  style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <span
                      style={{
                        width: '40px',
                        height: '40px',
                        borderRadius: '12px',
                        border: '2px solid #000',
                        background: m.isDefault ? '#FFFFFF' : `var(--neo-${m.accent})`,
                        display: 'grid',
                        placeItems: 'center',
                        flexShrink: 0,
                      }}
                    >
                      {m.type === 'wallet' ? (
                        <Wallet size={18} strokeWidth={2.5} />
                      ) : m.type === 'qris' ? (
                        <QrCode size={18} strokeWidth={2.5} />
                      ) : m.type === 'bank' ? (
                        <Landmark size={18} strokeWidth={2.5} />
                      ) : (
                        <CreditCard size={18} strokeWidth={2.5} />
                      )}
                    </span>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <strong className="truncate" style={{ display: 'block', fontSize: '14px', fontWeight: 900 }}>
                        {m.provider}
                      </strong>
                      <div className="truncate" style={{ fontSize: '11.5px', fontWeight: 600, color: 'var(--neo-muted)' }}>
                        {m.accountLabel}
                      </div>
                    </div>
                    <NeoBadge color={liveEnabled ? 'lime' : 'orange'}>
                      {liveEnabled ? 'Aktif' : 'Nonaktif'}
                    </NeoBadge>
                  </div>

                  <hr className="neo-divider" />
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                    {m.parentControlled ? (
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '11.5px', fontWeight: 700, color: 'var(--neo-muted)' }}>
                        <Lock size={13} strokeWidth={2.5} />
                        <span>Diatur oleh {family.parentName}</span>
                      </span>
                    ) : (
                      <span style={{ fontSize: '11.5px', fontWeight: 700, color: 'var(--neo-muted)' }}>
                        Dompet utama kamu
                      </span>
                    )}

                    {m.isDefault ? (
                      <NeoBadge color="black">Dipakai Utama</NeoBadge>
                    ) : canSetDefault ? (
                      <NeoButton
                        variant="secondary"
                        size="sm"
                        fullWidth={false}
                        onClick={() => setDefaultPaymentMethod(m.id)}
                      >
                        Jadikan Pilihan Utama
                      </NeoButton>
                    ) : null}
                  </div>
                </NeoCard>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  if (screen === 'A14') {
    const rangedOutflows = filterOutflowsByRange(
      transactions,
      activeAnakId,
      chartPreset,
      customStart,
      customEnd
    );
    const totalOut = rangedOutflows.reduce((acc, t) => acc + Math.abs(t.amount), 0);
    const avgOut = rangedOutflows.length > 0 ? Math.round(totalOut / rangedOutflows.length) : 0;
    const pieData = summarizeCategories(rangedOutflows);
    const displayedList = pieCatFilter
      ? rangedOutflows.filter((t) => t.category === pieCatFilter)
      : rangedOutflows;

    return (
      <div className="neo-screen">
        <NeoHeader
          title="Statistik Pengeluaran"
          subtitle={`Analisis rincian transaksi ${child.name}`}
          backTo="A1"
        />
        <div className="neo-scroll-body">
          <NeoCard variant="surface" padding="16px" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <span style={{ fontSize: '12px', fontWeight: 800 }}>Rentang Waktu</span>
            <NeoQuickChips<TimeRangePreset>
              compact
              ariaLabel="Pilih rentang waktu statistik kamu"
              options={TIME_RANGE_OPTIONS}
              selected={chartPreset}
              onSelect={(p) => {
                setChartPreset(p);
                setPieCatFilter(null);
              }}
            />
            {chartPreset === 'CUSTOM' && (
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                <label style={{ display: 'flex', flexDirection: 'column', gap: '4px', fontSize: '11.5px', fontWeight: 700 }}>
                  <span>Dari tanggal</span>
                  <input
                    type="date"
                    value={customStart}
                    max={TODAY_ISO}
                    onChange={(e) => setCustomStart(e.target.value)}
                    style={{
                      height: '44px',
                      padding: '0 8px',
                      borderRadius: '10px',
                      border: '2px solid #000',
                      background: 'var(--neo-canvas)',
                      fontSize: '12px',
                      fontWeight: 700,
                    }}
                  />
                </label>
                <label style={{ display: 'flex', flexDirection: 'column', gap: '4px', fontSize: '11.5px', fontWeight: 700 }}>
                  <span>Sampai tanggal</span>
                  <input
                    type="date"
                    value={customEnd}
                    max={TODAY_ISO}
                    onChange={(e) => setCustomEnd(e.target.value)}
                    style={{
                      height: '44px',
                      padding: '0 8px',
                      borderRadius: '10px',
                      border: '2px solid #000',
                      background: 'var(--neo-canvas)',
                      fontSize: '12px',
                      fontWeight: 700,
                    }}
                  />
                </label>
              </div>
            )}
          </NeoCard>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            <NeoCard variant="lime" padding="12px" style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
              <span style={{ fontSize: '11.5px', fontWeight: 800 }}>Total Pengeluaran</span>
              <strong className="tabular-nums truncate" style={{ fontSize: totalOut >= 10_000_000 ? '14px' : '16.5px', fontWeight: 900 }}>
                {formatRp(totalOut)}
              </strong>
              <span style={{ fontSize: '11px', fontWeight: 700 }}>{rangedOutflows.length} transaksi</span>
            </NeoCard>
            <NeoCard variant="surface" padding="12px" style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
              <span style={{ fontSize: '11.5px', fontWeight: 700, color: 'var(--neo-muted)' }}>Rata-rata / Transaksi</span>
              <strong className="tabular-nums truncate" style={{ fontSize: avgOut >= 10_000_000 ? '14px' : '16.5px', fontWeight: 900 }}>
                {formatRp(avgOut)}
              </strong>
              <span style={{ fontSize: '11px', fontWeight: 700, color: 'var(--neo-muted)' }}>Periode terpilih</span>
            </NeoCard>
          </div>

          <NeoCard variant="surface" padding="16px" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
              <strong style={{ fontSize: '14px', fontWeight: 900 }}>Proporsi Kategori (Pie Chart)</strong>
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
                Belum ada transaksi keluar pada rentang waktu ini.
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
              Rincian Transaksi {pieCatFilter ? `• ${pieCatFilter}` : ''} ({displayedList.length})
            </strong>
            {displayedList.map((tx) => (
              <NeoCard
                key={tx.id}
                variant="surface"
                padding="12px"
                onClick={() => handleTxTap(tx.id, true, tx.hasReceipt)}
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

  // A12 Minta Uang Tambahan
  const invalidReq = reqAmount < 1000 || reqReason.trim().length < 4;
  return (
    <div className="neo-screen">
      <NeoHeader title="Minta Uang Tambahan" subtitle={`Ajukan ke ${family.parentName}`} backTo="A1" />
      <div className="neo-scroll-body">
        <NeoCurrencyInput
          label="Nominal yang Kamu Ajukan"
          rightTag="Min. Rp 1.000"
          value={reqAmount}
          onChange={setReqAmount}
          accentBg={reqAmount < 1000 ? '#FFE4D9' : 'var(--neo-yellow)'}
        />
        <NeoQuickChips
          compact
          ariaLabel="Pilihan cepat nominal permintaan"
          options={[
            { label: 'Rp 50rb', value: 50000 },
            { label: 'Rp 75rb', value: 75000 },
            { label: 'Rp 150rb', value: 150000 },
            { label: 'Rp 250rb', value: 250000 },
          ]}
          selected={reqAmount}
          onSelect={setReqAmount}
        />

        <NeoTextarea
          label="Alasan Kebutuhan Kamu"
          placeholder="Contoh: Beli buku referensi praktikum..."
          value={reqReason}
          onChange={(e) => setReqReason(e.target.value)}
        />

        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
          <span style={{ fontSize: '12px', fontWeight: 700 }}>Kategori Kebutuhan</span>
          <NeoQuickChips
            compact
            ariaLabel="Kategori permintaan dana"
            options={[
              { label: 'Pendidikan', value: 'Pendidikan' },
              { label: 'Darurat', value: 'Darurat' },
              { label: 'Lainnya', value: 'Lainnya' },
            ]}
            selected={reqCategory}
            onSelect={setReqCategory}
          />
        </div>

        <NeoButton
          variant={reqPhoto ? 'lime' : 'secondary'}
          size="sm"
          icon={<Camera size={16} strokeWidth={2.5} />}
          onClick={() => {
            setReqPhoto(!reqPhoto);
            showToast(reqPhoto ? 'Foto bukti dilepas' : 'Foto bukti dilampirkan');
          }}
        >
          {reqPhoto ? 'Foto Bukti Terlampir ✓' : 'Lampirkan Foto Bukti (Opsional)'}
        </NeoButton>

        <div style={{ fontSize: '13.5px', fontWeight: 900, marginTop: '4px' }}>Riwayat Pengajuan Kamu</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {childReqs.slice(0, 2).map((r) => (
            <NeoCard key={r.id} variant="surface" padding="12px">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
                <div style={{ minWidth: 0 }}>
                  <strong className="tabular-nums" style={{ fontSize: '13.5px' }}>{formatRp(r.amount)}</strong>
                  <div className="truncate" style={{ fontSize: '11.5px', fontWeight: 600, color: 'var(--neo-muted)' }}>
                    {r.reason}
                  </div>
                </div>
                <NeoBadge
                  color={r.status === 'Disetujui' ? 'lime' : r.status === 'Ditolak' ? 'orange' : 'yellow'}
                >
                  {r.status}
                </NeoBadge>
              </div>
            </NeoCard>
          ))}
        </div>
      </div>

      <div className="neo-foot-dock">
        <NeoButton
          variant="primary"
          disabled={invalidReq}
          onClick={() => submitMoneyRequest(reqAmount, reqReason, reqCategory, reqPhoto)}
        >
          Kirim Permintaan {reqAmount >= 1000 ? formatRp(reqAmount) : ''}
        </NeoButton>
      </div>
    </div>
  );
};
