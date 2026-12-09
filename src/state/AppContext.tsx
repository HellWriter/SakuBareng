import React, { createContext, useContext, useMemo, useRef, useState } from 'react';
import {
  ChildId,
  ChildLimits,
  ChildProfile,
  FamilySettings,
  LastActionSummary,
  MoneyRequest,
  ParentTopUpCategory,
  ParentTopUpRecord,
  PaymentMethodItem,
  PaymentMethodType,
  RequestCategory,
  SavingsGoal,
  ScreenId,
  Transaction,
} from '../types/sakubareng';
import {
  INITIAL_CHILDREN,
  INITIAL_FAMILY,
  INITIAL_GOALS,
  INITIAL_PARENT_TOPUPS,
  INITIAL_PAYMENT_METHODS,
  INITIAL_REQUESTS,
  INITIAL_TRANSACTIONS,
  TODAY_ISO,
  formatRp,
} from './mockData';

interface AppContextValue {
  screen: ScreenId;
  go: (next: ScreenId) => void;
  back: () => void;
  toast: string | null;
  showToast: (msg: string) => void;
  family: FamilySettings;
  updateFamily: (patch: Partial<FamilySettings>) => void;
  childrenMap: Record<ChildId, ChildProfile>;
  activeAnakId: ChildId;
  setActiveAnakId: (id: ChildId) => void;
  selectedChildId: ChildId;
  setSelectedChildId: (id: ChildId) => void;
  activeTxId: string;
  setActiveTxId: (id: string) => void;
  activeGoalId: string;
  setActiveGoalId: (id: string) => void;
  activeRequestId: string;
  setActiveRequestId: (id: string) => void;
  transactions: Transaction[];
  goals: SavingsGoal[];
  requests: MoneyRequest[];
  parentTopUps: ParentTopUpRecord[];
  paymentMethods: PaymentMethodItem[];
  lastAction: LastActionSummary | null;
  // Modal states
  pendingPinReqId: string | null;
  setPendingPinReqId: (id: string | null) => void;
  receiptModalTxId: string | null;
  setReceiptModalTxId: (id: string | null) => void;
  logoutConfirmOpen: boolean;
  setLogoutConfirmOpen: (open: boolean) => void;
  qrisTab: 'scan' | 'tampil';
  setQrisTab: (tab: 'scan' | 'tampil') => void;
  // Validators & Interactive actions
  validateOutflow: (amount: number, childId?: ChildId) => string | null;
  hasLateMissingReceipt: (childId?: ChildId) => boolean;
  payQris: (merchant: string, amount: number) => boolean;
  payQrisCpm: (merchant: string, amount: number, cpmCode: string) => boolean;
  payVirtualAccount: (
    bankVa: string,
    serviceName: string,
    vaNumber: string,
    amount: number
  ) => boolean;
  sendTransfer: (
    recipientName: string,
    recipientChildId: ChildId | null,
    amount: number,
    note: string
  ) => boolean;
  sendBankTransfer: (
    bankName: string,
    accountNumber: string,
    recipientName: string,
    amount: number,
    note: string
  ) => boolean;
  uploadReceipt: (txId: string) => void;
  depositGoal: (goalId: string, amount: number) => boolean;
  createGoal: (
    title: string,
    target: number,
    targetDate: string,
    initialDeposit: number
  ) => boolean;
  submitMoneyRequest: (
    amount: number,
    reason: string,
    category: RequestCategory,
    hasPhotoProof: boolean
  ) => boolean;
  requestApprove: (reqId: string) => void;
  confirmApproveWithPin: (reqId: string, pinInput: string) => boolean;
  rejectRequest: (reqId: string, quickReason: string, customNote: string) => void;
  sendAllowance: (
    childId: ChildId,
    amount: number,
    note: string,
    makeRoutine: boolean
  ) => boolean;
  topUpParentBalance: (
    amount: number,
    methodLabel: string,
    category: ParentTopUpCategory,
    fee: number,
    paymentCode: string
  ) => boolean;
  setDefaultPaymentMethod: (id: string) => void;
  togglePaymentMethod: (id: string) => void;
  addParentPaymentMethod: (
    type: PaymentMethodType,
    provider: string,
    accountNumber: string,
    holderName: string
  ) => boolean;
  removeParentPaymentMethod: (id: string) => void;
  updateLimits: (childId: ChildId, patch: Partial<ChildLimits>) => void;
  toggleAnakSetting: (childId: ChildId, key: 'remindReceipt' | 'remindLimitLow') => void;
  markTxNormal: (txId: string) => void;
  resetDemo: () => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [screen, setScreen] = useState<ScreenId>('C1');
  const [history, setHistory] = useState<ScreenId[]>(['C1']);
  const [toast, setToast] = useState<string | null>(null);
  const toastTimer = useRef<number | null>(null);

  const [family, setFamily] = useState<FamilySettings>(() => ({ ...INITIAL_FAMILY }));
  const [childrenMap, setChildrenMap] = useState<Record<ChildId, ChildProfile>>(() =>
    structuredClone(INITIAL_CHILDREN)
  );
  const [activeAnakId, setActiveAnakId] = useState<ChildId>('raka');
  const [selectedChildId, setSelectedChildId] = useState<ChildId>('raka');
  const [transactions, setTransactions] = useState<Transaction[]>(() =>
    structuredClone(INITIAL_TRANSACTIONS)
  );
  const [goals, setGoals] = useState<SavingsGoal[]>(() => structuredClone(INITIAL_GOALS));
  const [requests, setRequests] = useState<MoneyRequest[]>(() => structuredClone(INITIAL_REQUESTS));
  const [parentTopUps, setParentTopUps] = useState<ParentTopUpRecord[]>(() =>
    structuredClone(INITIAL_PARENT_TOPUPS)
  );
  const [paymentMethods, setPaymentMethods] = useState<PaymentMethodItem[]>(() =>
    structuredClone(INITIAL_PAYMENT_METHODS)
  );

  const [activeTxId, setActiveTxId] = useState<string>('tx2');
  const [activeGoalId, setActiveGoalId] = useState<string>('g1');
  const [activeRequestId, setActiveRequestId] = useState<string>('req1');
  const [lastAction, setLastAction] = useState<LastActionSummary | null>(null);

  // Modals
  const [pendingPinReqId, setPendingPinReqId] = useState<string | null>(null);
  const [receiptModalTxId, setReceiptModalTxId] = useState<string | null>(null);
  const [logoutConfirmOpen, setLogoutConfirmOpen] = useState<boolean>(false);
  const [qrisTab, setQrisTab] = useState<'scan' | 'tampil'>('scan');

  const showToast = (msg: string) => {
    setToast(msg);
    if (toastTimer.current) window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(null), 2600);
  };

  const go = (next: ScreenId) => {
    setHistory((prev) => [...prev.slice(-15), next]);
    setScreen(next);
  };

  const back = () => {
    setHistory((prev) => {
      if (prev.length <= 1) return prev;
      const sliced = prev.slice(0, -1);
      setScreen(sliced[sliced.length - 1]);
      return sliced;
    });
  };

  const updateFamily = (patch: Partial<FamilySettings>) => {
    setFamily((prev) => ({ ...prev, ...patch }));
  };

  const hasLateMissingReceipt = (cid: ChildId = activeAnakId): boolean => {
    return transactions.some(
      (t) => t.childId === cid && t.amount < 0 && !t.hasReceipt && t.dayGroup !== 'Hari ini'
    );
  };

  // Unified Multi-Tier FinTech Outflow Validator (QRIS & Transfer)
  const validateOutflow = (amount: number, cid: ChildId = activeAnakId): string | null => {
    const child = childrenMap[cid];
    if (!Number.isFinite(amount) || amount < 1000) {
      return 'Minimal transaksi Rp 1.000';
    }
    if (child.limits.blockLateReceipt && hasLateMissingReceipt(cid)) {
      return 'Transaksi diblokir sementara: unggah dulu struk belanja yang terlambat >24 jam.';
    }
    if (amount > child.saldo) {
      return `Saldo kamu tidak mencukupi (${formatRp(child.saldo)})`;
    }
    if (amount > child.limits.perTx) {
      return `Melebihi batas per transaksi (${formatRp(child.limits.perTx)}). Ajukan Minta Uang Tambahan.`;
    }
    const remainingDaily = Math.max(0, child.limits.daily - child.spentToday);
    if (amount > remainingDaily) {
      return `Melebihi sisa limit hari ini (${formatRp(remainingDaily)})`;
    }
    const remainingMonthly = Math.max(0, child.limits.monthly - child.spentMonth);
    if (amount > remainingMonthly) {
      return `Melebihi sisa limit bulanan (${formatRp(remainingMonthly)})`;
    }
    return null;
  };

  const payQris = (merchant: string, amount: number): boolean => {
    const err = validateOutflow(amount, activeAnakId);
    if (err) {
      showToast(err);
      return false;
    }
    const child = childrenMap[activeAnakId];
    const remainingDaily = Math.max(0, child.limits.daily - child.spentToday);
    const newRemaining = remainingDaily - amount;
    const txId = `tx-${Date.now()}`;
    const receiptNo = `SB-2026-${Math.floor(1000 + Math.random() * 9000)}`;

    setChildrenMap((prev) => {
      const c = prev[activeAnakId];
      const nextWeekly = [...c.weeklySpendingK];
      nextWeekly[6] = nextWeekly[6] + Math.round(amount / 1000);
      return {
        ...prev,
        [activeAnakId]: {
          ...c,
          saldo: c.saldo - amount,
          spentToday: c.spentToday + amount,
          spentMonth: c.spentMonth + amount,
          weeklySpendingK: nextWeekly,
        },
      };
    });

    setTransactions((prev) => [
      {
        id: txId,
        childId: activeAnakId,
        title: merchant,
        subtitle: 'QRIS Statis • Baru saja',
        amount: -amount,
        category: 'Makan & Minum',
        timeLabel: 'Hari ini, baru saja',
        dateIso: TODAY_ISO,
        dayGroup: 'Hari ini',
        method: 'Pembayaran QRIS',
        hasReceipt: true,
        receiptNo,
        merchantAddress: 'Jl. Ring Road Utara, Sleman',
        receiptItems: [{ name: `Tagihan ${merchant}`, qty: 1, price: amount }],
      },
      ...prev,
    ]);

    setLastAction({
      title: 'Pembayaran Berhasil',
      subtitle: 'Pembayaran QRIS selesai. Struk digital tersimpan otomatis di Riwayat kamu.',
      rows: [
        { label: 'Merchant', value: merchant },
        { label: 'Nominal', value: formatRp(amount) },
        { label: 'Sumber dana', value: 'Saldo Uang Saku' },
        { label: 'Sisa limit hari ini', value: formatRp(newRemaining) },
      ],
      primaryBack: 'A1',
      primaryLabel: 'Kembali ke Beranda',
      secondaryGo: { label: 'Lihat Riwayat', screen: 'A2' },
    });
    go('A6');
    return true;
  };

  const payQrisCpm = (merchant: string, amount: number, cpmCode: string): boolean => {
    const err = validateOutflow(amount, activeAnakId);
    if (err) {
      showToast(err);
      return false;
    }
    const child = childrenMap[activeAnakId];
    const remainingDaily = Math.max(0, child.limits.daily - child.spentToday);
    const newRemaining = remainingDaily - amount;
    const newSaldo = child.saldo - amount;
    const txId = `tx-cpm-${Date.now()}`;
    const receiptNo = `CPM-${Math.floor(100000 + Math.random() * 899999)}`;

    setChildrenMap((prev) => {
      const c = prev[activeAnakId];
      const nextWeekly = [...c.weeklySpendingK];
      nextWeekly[6] = nextWeekly[6] + Math.round(amount / 1000);
      return {
        ...prev,
        [activeAnakId]: {
          ...c,
          saldo: newSaldo,
          spentToday: c.spentToday + amount,
          spentMonth: c.spentMonth + amount,
          weeklySpendingK: nextWeekly,
        },
      };
    });

    setTransactions((prev) => [
      {
        id: txId,
        childId: activeAnakId,
        title: merchant,
        subtitle: 'Scan Kasir • Baru saja',
        amount: -amount,
        category: 'Makan & Minum',
        timeLabel: 'Hari ini, baru saja',
        dateIso: TODAY_ISO,
        dayGroup: 'Hari ini',
        method: 'QRIS Tampil',
        hasReceipt: true,
        receiptNo,
        merchantAddress: `${merchant} • QRIS Tampil`,
        receiptItems: [{ name: `Belanja di ${merchant}`, qty: 1, price: amount }],
      },
      ...prev,
    ]);

    setLastAction({
      title: 'Pembayaran Kasir Berhasil',
      subtitle: `Kode QRIS Tampil berhasil dipindai kasir ${merchant}. Struk digital tersimpan otomatis.`,
      rows: [
        { label: 'Gerai / Merchant', value: merchant },
        { label: 'Kode QRIS Tampil', value: cpmCode },
        { label: 'Nominal', value: formatRp(amount) },
        { label: 'Sisa limit hari ini', value: formatRp(newRemaining) },
        { label: 'Sisa saldo kamu', value: formatRp(newSaldo) },
      ],
      primaryBack: 'A1',
      primaryLabel: 'Kembali ke Beranda',
      secondaryGo: { label: 'Lihat Riwayat', screen: 'A2' },
    });
    go('A6');
    return true;
  };

  const payVirtualAccount = (
    bankVa: string,
    serviceName: string,
    vaNumber: string,
    amount: number
  ): boolean => {
    const cleanVa = vaNumber.replace(/\D/g, '');
    if (cleanVa.length < 10) {
      showToast('Nomor Virtual Account minimal 10 digit angka.');
      return false;
    }
    const err = validateOutflow(amount, activeAnakId);
    if (err) {
      showToast(err);
      return false;
    }
    const child = childrenMap[activeAnakId];
    const remainingDaily = Math.max(0, child.limits.daily - child.spentToday);
    const newRemaining = remainingDaily - amount;
    const newSaldo = child.saldo - amount;
    const txId = `tx-va-${Date.now()}`;
    const receiptNo = `VA-${Math.floor(100000 + Math.random() * 899999)}`;
    const isEducation = serviceName.includes('Kampus') || serviceName.includes('Buku');

    setChildrenMap((prev) => {
      const c = prev[activeAnakId];
      const nextWeekly = [...c.weeklySpendingK];
      nextWeekly[6] = nextWeekly[6] + Math.round(amount / 1000);
      return {
        ...prev,
        [activeAnakId]: {
          ...c,
          saldo: newSaldo,
          spentToday: c.spentToday + amount,
          spentMonth: c.spentMonth + amount,
          weeklySpendingK: nextWeekly,
        },
      };
    });

    setTransactions((prev) => [
      {
        id: txId,
        childId: activeAnakId,
        title: `${serviceName} (${bankVa})`,
        subtitle: `VA ${cleanVa}`,
        amount: -amount,
        category: isEducation ? 'Pendidikan' : 'Lainnya',
        timeLabel: 'Hari ini, baru saja',
        dateIso: TODAY_ISO,
        dayGroup: 'Hari ini',
        method: 'Virtual Account',
        hasReceipt: true,
        receiptNo,
        merchantAddress: `${bankVa} • ${serviceName}`,
        receiptItems: [
          { name: `Tagihan ${serviceName}`, qty: 1, price: amount },
          { name: 'Biaya Admin VA', qty: 1, price: 0 },
        ],
      },
      ...prev,
    ]);

    setLastAction({
      title: 'Pembayaran VA Berhasil',
      subtitle: `Tagihan ${serviceName} melalui ${bankVa} telah lunas dan tercatat di Riwayat kamu.`,
      rows: [
        { label: 'Layanan', value: serviceName },
        { label: 'Penyedia VA', value: bankVa },
        { label: 'Nomor VA', value: cleanVa },
        { label: 'Nominal', value: formatRp(amount) },
        { label: 'Biaya Admin', value: 'Gratis' },
        { label: 'Sisa limit hari ini', value: formatRp(newRemaining) },
        { label: 'Sisa saldo kamu', value: formatRp(newSaldo) },
      ],
      primaryBack: 'A1',
      primaryLabel: 'Kembali ke Beranda',
      secondaryGo: { label: 'Lihat Riwayat', screen: 'A2' },
    });
    go('A6');
    return true;
  };

  const sendTransfer = (
    recipientName: string,
    recipientChildId: ChildId | null,
    amount: number,
    note: string
  ): boolean => {
    const err = validateOutflow(amount, activeAnakId);
    if (err) {
      showToast(err);
      return false;
    }
    const sender = childrenMap[activeAnakId];
    const newSaldo = sender.saldo - amount;
    const remainingAfter = Math.max(0, sender.limits.daily - (sender.spentToday + amount));
    const receiptNo = `TF-${Math.floor(100000 + Math.random() * 899999)}`;

    setChildrenMap((prev) => {
      const next = { ...prev };
      const nextWeekly = [...prev[activeAnakId].weeklySpendingK];
      nextWeekly[6] = nextWeekly[6] + Math.round(amount / 1000);
      next[activeAnakId] = {
        ...prev[activeAnakId],
        saldo: newSaldo,
        spentToday: prev[activeAnakId].spentToday + amount,
        spentMonth: prev[activeAnakId].spentMonth + amount,
        weeklySpendingK: nextWeekly,
      };
      if (recipientChildId && recipientChildId !== activeAnakId) {
        next[recipientChildId] = {
          ...prev[recipientChildId],
          saldo: prev[recipientChildId].saldo + amount,
        };
      }
      return next;
    });

    const newTxs: Transaction[] = [
      {
        id: `tx-${Date.now()}`,
        childId: activeAnakId,
        title: `Transfer ke ${recipientName}`,
        subtitle: note.trim() || 'Transfer keluarga',
        amount: -amount,
        category: 'Transfer',
        timeLabel: 'Hari ini, baru saja',
        dateIso: TODAY_ISO,
        dayGroup: 'Hari ini',
        method: 'Transfer Keluarga',
        hasReceipt: true,
        receiptNo,
      },
    ];

    if (recipientChildId && recipientChildId !== activeAnakId) {
      newTxs.push({
        id: `tx-in-${Date.now()}`,
        childId: recipientChildId,
        title: `Transfer dari ${sender.name}`,
        subtitle: note.trim() || 'Transfer keluarga',
        amount: amount,
        category: 'Transfer',
        timeLabel: 'Hari ini, baru saja',
        dateIso: TODAY_ISO,
        dayGroup: 'Hari ini',
        method: 'Transfer Keluarga',
        hasReceipt: true,
        receiptNo,
      });
    }

    setTransactions((prev) => [...newTxs, ...prev]);

    setLastAction({
      title: 'Transfer Berhasil',
      subtitle: `${formatRp(amount)} sudah terkirim ke ${recipientName}. Struk digital tersimpan di Riwayat kamu.`,
      rows: [
        { label: 'Penerima', value: recipientName },
        { label: 'Nominal', value: formatRp(amount) },
        { label: 'Catatan', value: note.trim() || 'Transfer keluarga' },
        { label: 'Sisa limit hari ini', value: formatRp(remainingAfter) },
        { label: 'Sisa saldo kamu', value: formatRp(newSaldo) },
      ],
      primaryBack: 'A1',
      primaryLabel: 'Kembali ke Beranda',
      secondaryGo: { label: 'Lihat Riwayat', screen: 'A2' },
    });
    go('A8');
    return true;
  };

  const sendBankTransfer = (
    bankName: string,
    accountNumber: string,
    recipientName: string,
    amount: number,
    note: string
  ): boolean => {
    const BI_FAST_FEE = 2500;
    const sender = childrenMap[activeAnakId];
    const cleanAcc = accountNumber.replace(/\D/g, '');
    if (cleanAcc.length < 8) {
      showToast('Nomor rekening tujuan minimal 8 digit angka.');
      return false;
    }
    if (recipientName.trim().length < 2) {
      showToast('Masukkan nama pemilik rekening penerima.');
      return false;
    }
    const err = validateOutflow(amount, activeAnakId);
    if (err) {
      showToast(err);
      return false;
    }
    if (amount + BI_FAST_FEE > sender.saldo) {
      showToast('Saldo kamu tidak mencukupi untuk nominal + biaya BI-FAST Rp 2.500');
      return false;
    }

    const totalDebit = amount + BI_FAST_FEE;
    const newSaldo = sender.saldo - totalDebit;
    const remainingAfter = Math.max(0, sender.limits.daily - (sender.spentToday + amount));
    const receiptNo = `BF-${Math.floor(100000 + Math.random() * 899999)}`;
    const cleanRecipient = recipientName.trim();
    const maskedAcc = cleanAcc.length > 4 ? `•••• ${cleanAcc.slice(-4)}` : cleanAcc;

    setChildrenMap((prev) => {
      const c = prev[activeAnakId];
      const nextWeekly = [...c.weeklySpendingK];
      nextWeekly[6] = nextWeekly[6] + Math.round(amount / 1000);
      return {
        ...prev,
        [activeAnakId]: {
          ...c,
          saldo: newSaldo,
          spentToday: c.spentToday + amount,
          spentMonth: c.spentMonth + amount,
          weeklySpendingK: nextWeekly,
        },
      };
    });

    setTransactions((prev) => [
      {
        id: `tx-bank-${Date.now()}`,
        childId: activeAnakId,
        title: `Transfer ${bankName} • ${cleanRecipient}`,
        subtitle: note.trim() || `Rek ${maskedAcc} via BI-FAST`,
        amount: -amount,
        category: 'Transfer',
        timeLabel: 'Hari ini, baru saja',
        dateIso: TODAY_ISO,
        dayGroup: 'Hari ini',
        method: 'Transfer Bank',
        hasReceipt: true,
        receiptNo,
        merchantAddress: `${bankName} • Rek ${cleanAcc}`,
        receiptItems: [
          { name: `Transfer ke ${cleanRecipient}`, qty: 1, price: amount },
          { name: 'Biaya Admin BI-FAST', qty: 1, price: BI_FAST_FEE },
        ],
      },
      ...prev,
    ]);

    setLastAction({
      title: 'Transfer Bank Berhasil',
      subtitle: `${formatRp(amount)} telah dikirim ke rekening ${bankName} atas nama ${cleanRecipient}.`,
      rows: [
        { label: 'Bank Tujuan', value: bankName },
        { label: 'Nomor Rekening', value: cleanAcc },
        { label: 'Nama Penerima', value: cleanRecipient },
        { label: 'Nominal Transfer', value: formatRp(amount) },
        { label: 'Biaya Admin BI-FAST', value: formatRp(BI_FAST_FEE) },
        { label: 'Total Debet', value: formatRp(totalDebit) },
        { label: 'Sisa limit hari ini', value: formatRp(remainingAfter) },
        { label: 'Sisa saldo kamu', value: formatRp(newSaldo) },
      ],
      primaryBack: 'A1',
      primaryLabel: 'Kembali ke Beranda',
      secondaryGo: { label: 'Lihat Riwayat', screen: 'A2' },
    });
    go('A8');
    return true;
  };

  const uploadReceipt = (txId: string) => {
    setTransactions((prev) =>
      prev.map((t) =>
        t.id === txId
          ? {
              ...t,
              hasReceipt: true,
              receiptNo: t.receiptNo || `UP-${Math.floor(1000 + Math.random() * 9000)}`,
            }
          : t
      )
    );
    showToast('Struk berhasil kamu unggah!');
    go('A2');
  };

  const depositGoal = (goalId: string, amount: number): boolean => {
    const child = childrenMap[activeAnakId];
    if (amount < 1000) {
      showToast('Minimal setoran tabungan Rp 1.000');
      return false;
    }
    if (amount > child.saldo) {
      showToast('Saldo uang saku kamu tidak mencukupi');
      return false;
    }
    setChildrenMap((prev) => ({
      ...prev,
      [activeAnakId]: { ...prev[activeAnakId], saldo: prev[activeAnakId].saldo - amount },
    }));
    setGoals((prev) =>
      prev.map((g) => (g.id === goalId ? { ...g, current: g.current + amount } : g))
    );
    showToast(`Setoran ${formatRp(amount)} masuk ke tabungan kamu!`);
    go('A9');
    return true;
  };

  const createGoal = (
    title: string,
    target: number,
    targetDate: string,
    initialDeposit: number
  ): boolean => {
    const child = childrenMap[activeAnakId];
    if (title.trim().length < 2) {
      showToast('Masukkan nama tujuan minimal 2 karakter');
      return false;
    }
    if (target < 10000) {
      showToast('Target tabungan minimal Rp 10.000');
      return false;
    }
    if (initialDeposit > child.saldo) {
      showToast('Saldo kamu tidak cukup untuk setoran awal');
      return false;
    }
    if (initialDeposit > 0) {
      setChildrenMap((prev) => ({
        ...prev,
        [activeAnakId]: {
          ...prev[activeAnakId],
          saldo: prev[activeAnakId].saldo - initialDeposit,
        },
      }));
    }
    const accents: SavingsGoal['accent'][] = ['lime', 'mint', 'yellow', 'violet', 'magenta'];
    setGoals((prev) => [
      ...prev,
      {
        id: `g-${Date.now()}`,
        childId: activeAnakId,
        title: title.trim(),
        current: initialDeposit,
        target,
        targetDate: targetDate.trim() || 'Des 2027',
        accent: accents[prev.length % accents.length],
      },
    ]);
    showToast('Tujuan tabungan baru berhasil kamu buat!');
    go('A9');
    return true;
  };

  const submitMoneyRequest = (
    amount: number,
    reason: string,
    category: RequestCategory,
    hasPhotoProof: boolean
  ): boolean => {
    if (amount < 1000) {
      showToast('Minimal permintaan dana Rp 1.000');
      return false;
    }
    if (reason.trim().length < 4) {
      showToast('Tuliskan alasan kebutuhan yang jelas');
      return false;
    }
    const child = childrenMap[activeAnakId];
    const reqId = `req-${Date.now()}`;
    const newReq: MoneyRequest = {
      id: reqId,
      childId: activeAnakId,
      childName: child.name,
      amount,
      reason: reason.trim(),
      category,
      status: 'Menunggu',
      timeLabel: 'Baru saja',
      hasPhotoProof,
    };
    setRequests((prev) => [newReq, ...prev]);
    setSelectedChildId(activeAnakId);
    setActiveRequestId(reqId);
    setLastAction({
      title: 'Permintaan Terkirim',
      subtitle: `${family.parentName} akan menerima notifikasi. Kamu dapat memantau statusnya di daftar permintaan.`,
      rows: [
        { label: 'Ditujukan ke', value: family.parentName },
        { label: 'Nominal', value: formatRp(amount) },
        { label: 'Kategori', value: category },
        { label: 'Status', value: 'Menunggu persetujuan' },
      ],
      primaryBack: 'A1',
      primaryLabel: 'Kembali ke Beranda',
      secondaryGo: { label: 'Lihat Riwayat Permintaan', screen: 'A12' },
    });
    go('A13');
    return true;
  };

  const executeApprove = (reqId: string) => {
    const req = requests.find((r) => r.id === reqId);
    if (!req || req.status !== 'Menunggu') return;
    if (req.amount > family.parentBalance) {
      showToast('Saldo Utama Anda tidak mencukupi. Silakan Top-Up terlebih dahulu.');
      setPendingPinReqId(null);
      return;
    }
    const child = childrenMap[req.childId];
    const newSaldo = child.saldo + req.amount;
    const newParentBalance = family.parentBalance - req.amount;

    setFamily((prev) => ({ ...prev, parentBalance: Math.max(0, prev.parentBalance - req.amount) }));
    setRequests((prev) =>
      prev.map((r) => (r.id === reqId ? { ...r, status: 'Disetujui' } : r))
    );
    setChildrenMap((prev) => ({
      ...prev,
      [req.childId]: { ...prev[req.childId], saldo: newSaldo },
    }));
    setTransactions((prev) => [
      {
        id: `tx-app-${Date.now()}`,
        childId: req.childId,
        title: `Tambahan Dana (${req.category})`,
        subtitle: req.reason,
        amount: req.amount,
        category: 'Uang Saku',
        timeLabel: 'Hari ini, baru saja',
        dateIso: TODAY_ISO,
        dayGroup: 'Hari ini',
        method: 'Persetujuan Orang Tua',
        hasReceipt: true,
        receiptNo: `AP-${Math.floor(1000 + Math.random() * 9000)}`,
      },
      ...prev,
    ]);
    setLastAction({
      title: 'Permintaan Disetujui',
      subtitle: `${formatRp(req.amount)} telah dicairkan dari Saldo Utama ke saldo ${req.childName}.`,
      rows: [
        { label: 'Penerima', value: req.childName },
        { label: 'Nominal', value: formatRp(req.amount) },
        { label: 'Alasan', value: req.reason },
        { label: 'Sisa Saldo Utama', value: formatRp(newParentBalance) },
        { label: `Saldo ${req.childName} sekarang`, value: formatRp(newSaldo) },
      ],
      primaryBack: 'B1',
      primaryLabel: 'Kembali ke Ringkasan',
      secondaryGo: { label: 'Lihat Permintaan Lain', screen: 'B6' },
    });
    setPendingPinReqId(null);
    go('B7');
  };

  const requestApprove = (reqId: string) => {
    setActiveRequestId(reqId);
    if (family.pinForApproval) {
      setPendingPinReqId(reqId);
    } else {
      executeApprove(reqId);
    }
  };

  const confirmApproveWithPin = (reqId: string, pinInput: string): boolean => {
    if (pinInput !== family.approvalPin) {
      return false;
    }
    executeApprove(reqId);
    return true;
  };

  const rejectRequest = (reqId: string, quickReason: string, customNote: string) => {
    const note = customNote.trim() || quickReason;
    setRequests((prev) =>
      prev.map((r) => (r.id === reqId ? { ...r, status: 'Ditolak', parentNote: note } : r))
    );
    showToast('Permintaan ditolak & catatan dikirim ke anak');
    go('B6');
  };

  const sendAllowance = (
    childId: ChildId,
    amount: number,
    note: string,
    makeRoutine: boolean
  ): boolean => {
    if (amount < 1000) {
      showToast('Minimal pengiriman uang saku Rp 1.000');
      return false;
    }
    if (amount > family.parentBalance) {
      showToast('Saldo Utama Anda tidak mencukupi. Silakan Top-Up terlebih dahulu.');
      return false;
    }
    const child = childrenMap[childId];
    setFamily((prev) => ({ ...prev, parentBalance: Math.max(0, prev.parentBalance - amount) }));
    setChildrenMap((prev) => ({
      ...prev,
      [childId]: {
        ...prev[childId],
        saldo: prev[childId].saldo + amount,
        limits: { ...prev[childId].limits, routineAuto: makeRoutine },
      },
    }));
    setTransactions((prev) => [
      {
        id: `tx-saku-${Date.now()}`,
        childId,
        title: 'Uang Saku Masuk',
        subtitle: note.trim() || `Dari ${family.parentName}`,
        amount,
        category: 'Uang Saku',
        timeLabel: 'Hari ini, baru saja',
        dateIso: TODAY_ISO,
        dayGroup: 'Hari ini',
        method: makeRoutine ? 'Uang Saku Otomatis' : 'Transfer Keluarga',
        hasReceipt: true,
        receiptNo: `US-${Math.floor(1000 + Math.random() * 9000)}`,
      },
      ...prev,
    ]);
    showToast(`Uang saku ${formatRp(amount)} terkirim ke ${child.name}!`);
    go('B1');
    return true;
  };

  const topUpParentBalance = (
    amount: number,
    methodLabel: string,
    category: ParentTopUpCategory,
    fee: number,
    paymentCode: string
  ): boolean => {
    if (!Number.isFinite(amount) || amount < 10_000 || amount > 50_000_000) {
      showToast('Nominal Top-Up minimal Rp 10.000 dan maksimal Rp 50.000.000');
      return false;
    }
    setFamily((prev) => ({ ...prev, parentBalance: prev.parentBalance + amount }));
    setParentTopUps((prev) => [
      {
        id: `tu-${Date.now()}`,
        methodLabel,
        category,
        amount,
        fee,
        paymentCode,
        status: 'Berhasil',
        timeLabel: 'Hari ini, baru saja',
      },
      ...prev,
    ]);
    showToast(`Top-Up ${formatRp(amount)} masuk ke Saldo Utama Anda!`);
    return true;
  };

  const setDefaultPaymentMethod = (id: string) => {
    const target = paymentMethods.find((m) => m.id === id);
    if (!target || !target.enabled) {
      showToast('Aktifkan metode pembayaran terlebih dahulu.');
      return;
    }
    setPaymentMethods((prev) =>
      prev.map((m) =>
        m.owner === target.owner ? { ...m, isDefault: m.id === id } : m
      )
    );
    showToast(`${target.provider} dijadikan metode utama.`);
  };

  const togglePaymentMethod = (id: string) => {
    const target = paymentMethods.find((m) => m.id === id);
    if (!target) return;
    if (target.isDefault && target.enabled) {
      showToast('Pindahkan metode utama terlebih dahulu sebelum menonaktifkan.');
      return;
    }
    setPaymentMethods((prev) =>
      prev.map((m) => (m.id === id ? { ...m, enabled: !m.enabled } : m))
    );
    showToast(`${target.provider} ${target.enabled ? 'dinonaktifkan' : 'diaktifkan'}.`);
  };

  const addParentPaymentMethod = (
    type: PaymentMethodType,
    provider: string,
    accountNumber: string,
    holderName: string
  ): boolean => {
    const cleaned = accountNumber.trim();
    if (provider.trim().length < 2 || cleaned.length < 6 || holderName.trim().length < 2) {
      showToast('Lengkapi nama penyedia, nomor rekening/HP minimal 6 digit, dan nama pemilik.');
      return false;
    }
    const last4 = cleaned.slice(-4);
    const label = type === 'ewallet' && cleaned.length >= 8
      ? `${cleaned.slice(0, 4)}-••••-${last4}`
      : `•••• ${last4}`;
    const accents: PaymentMethodItem['accent'][] = ['lime', 'mint', 'violet', 'yellow'];
    setPaymentMethods((prev) => [
      ...prev,
      {
        id: `pm-ortu-${Date.now()}`,
        owner: 'ortu',
        type,
        provider: provider.trim(),
        accountLabel: label,
        holderName: holderName.trim(),
        accent: accents[prev.length % accents.length],
        isDefault: false,
        enabled: true,
      },
    ]);
    showToast(`${provider.trim()} berhasil ditambahkan ke Metode Pembayaran!`);
    return true;
  };

  const removeParentPaymentMethod = (id: string) => {
    const target = paymentMethods.find((m) => m.id === id && m.owner === 'ortu');
    if (!target) return;
    if (target.isDefault) {
      showToast('Metode utama tidak dapat dihapus. Pilih metode utama lain dulu.');
      return;
    }
    setPaymentMethods((prev) => prev.filter((m) => m.id !== id));
    showToast(`${target.provider} dihapus dari daftar.`);
  };

  const updateLimits = (childId: ChildId, patch: Partial<ChildLimits>) => {
    setChildrenMap((prev) => ({
      ...prev,
      [childId]: {
        ...prev[childId],
        limits: { ...prev[childId].limits, ...patch },
      },
    }));
  };

  const toggleAnakSetting = (childId: ChildId, key: 'remindReceipt' | 'remindLimitLow') => {
    setChildrenMap((prev) => ({
      ...prev,
      [childId]: {
        ...prev[childId],
        [key]: !prev[childId][key],
      },
    }));
  };

  const markTxNormal = (txId: string) => {
    setTransactions((prev) =>
      prev.map((t) => (t.id === txId ? { ...t, markedNormal: true } : t))
    );
    showToast('Transaksi ditandai wajar');
    go('B3');
  };

  const resetDemo = () => {
    setFamily({ ...INITIAL_FAMILY });
    setChildrenMap(structuredClone(INITIAL_CHILDREN));
    setTransactions(structuredClone(INITIAL_TRANSACTIONS));
    setGoals(structuredClone(INITIAL_GOALS));
    setRequests(structuredClone(INITIAL_REQUESTS));
    setParentTopUps(structuredClone(INITIAL_PARENT_TOPUPS));
    setPaymentMethods(structuredClone(INITIAL_PAYMENT_METHODS));
    setActiveAnakId('raka');
    setSelectedChildId('raka');
    setActiveTxId('tx2');
    setActiveGoalId('g1');
    setActiveRequestId('req1');
    setLastAction(null);
    setPendingPinReqId(null);
    setReceiptModalTxId(null);
    setLogoutConfirmOpen(false);
    showToast('Data dikembalikan ke kondisi awal');
  };

  const value = useMemo<AppContextValue>(
    () => ({
      screen,
      go,
      back,
      toast,
      showToast,
      family,
      updateFamily,
      childrenMap,
      activeAnakId,
      setActiveAnakId,
      selectedChildId,
      setSelectedChildId,
      activeTxId,
      setActiveTxId,
      activeGoalId,
      setActiveGoalId,
      activeRequestId,
      setActiveRequestId,
      transactions,
      goals,
      requests,
      parentTopUps,
      paymentMethods,
      lastAction,
      pendingPinReqId,
      setPendingPinReqId,
      receiptModalTxId,
      setReceiptModalTxId,
      logoutConfirmOpen,
      setLogoutConfirmOpen,
      qrisTab,
      setQrisTab,
      validateOutflow,
      hasLateMissingReceipt,
      payQris,
      payQrisCpm,
      payVirtualAccount,
      sendTransfer,
      sendBankTransfer,
      uploadReceipt,
      depositGoal,
      createGoal,
      submitMoneyRequest,
      requestApprove,
      confirmApproveWithPin,
      rejectRequest,
      sendAllowance,
      topUpParentBalance,
      setDefaultPaymentMethod,
      togglePaymentMethod,
      addParentPaymentMethod,
      removeParentPaymentMethod,
      updateLimits,
      toggleAnakSetting,
      markTxNormal,
      resetDemo,
    }),
    [
      screen,
      toast,
      family,
      childrenMap,
      activeAnakId,
      selectedChildId,
      activeTxId,
      activeGoalId,
      activeRequestId,
      transactions,
      goals,
      requests,
      parentTopUps,
      paymentMethods,
      lastAction,
      pendingPinReqId,
      receiptModalTxId,
      logoutConfirmOpen,
      qrisTab,
    ]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
