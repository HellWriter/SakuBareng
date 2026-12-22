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
  PendingAuthChallenge,
  RequestCategory,
  SavingsGoal,
  ScreenId,
  Transaction,
  UserRole,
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
  generateFamilyCode,
} from './mockData';

interface AppContextValue {
  screen: ScreenId;
  go: (next: ScreenId) => void;
  back: () => void;
  handleHardwareBack: () => boolean;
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
  serviceActorRole: UserRole;
  openService: (target: 'S1' | 'S2' | 'S3' | 'S4' | 'S5', role: UserRole) => void;
  // Modal states
  pendingAuth: PendingAuthChallenge | null;
  cancelPendingAuth: () => void;
  completeBiometricAuth: () => void;
  confirmPinAuth: (pinInput: string) => boolean;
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
  updateChildProfile: (
    childId: ChildId,
    patch: Partial<Pick<ChildProfile, 'name' | 'level' | 'email' | 'phone' | 'avatarColor' | 'avatarEmoji'>>
  ) => void;
  changePin: (
    role: UserRole,
    oldPin: string,
    newPin: string,
    confirmPin: string
  ) => { ok: boolean; error?: string };
  toggleAnakSetting: (
    childId: ChildId,
    key: 'remindReceipt' | 'remindLimitLow' | 'biometricEnabled'
  ) => void;
  markTxNormal: (txId: string) => void;
  payBill: (
    role: UserRole,
    billerName: string,
    customerId: string,
    amount: number,
    adminFee: number
  ) => boolean;
  buyPulsa: (
    role: UserRole,
    operatorName: string,
    phoneNumber: string,
    packageLabel: string,
    price: number
  ) => boolean;
  createSplitBill: (
    role: UserRole,
    title: string,
    totalAmount: number,
    participants: { name: string; share: number; isSelf?: boolean }[]
  ) => boolean;
  sendGift: (
    role: UserRole,
    recipientLabel: string,
    recipientChildId: ChildId | null,
    amount: number,
    cardTheme: string,
    message: string
  ) => boolean;
  transferEwallet: (
    role: UserRole,
    provider: string,
    phoneNumber: string,
    recipientName: string,
    amount: number
  ) => boolean;
  resetDemo: () => void;
}

const BIOMETRIC_STORAGE_KEY = 'sakubareng_biometric_prefs_v1';

interface BiometricPrefs {
  ortu: boolean;
  raka: boolean;
  nayla: boolean;
}

function loadBiometricPrefs(): BiometricPrefs {
  const defaults: BiometricPrefs = {
    ortu: INITIAL_FAMILY.biometricApproval,
    raka: INITIAL_CHILDREN.raka.biometricEnabled,
    nayla: INITIAL_CHILDREN.nayla.biometricEnabled,
  };
  try {
    const raw = window.localStorage.getItem(BIOMETRIC_STORAGE_KEY);
    if (!raw) return defaults;
    const parsed = JSON.parse(raw) as Partial<BiometricPrefs>;
    return {
      ortu: typeof parsed.ortu === 'boolean' ? parsed.ortu : defaults.ortu,
      raka: typeof parsed.raka === 'boolean' ? parsed.raka : defaults.raka,
      nayla: typeof parsed.nayla === 'boolean' ? parsed.nayla : defaults.nayla,
    };
  } catch {
    return defaults;
  }
}

function saveBiometricPrefs(patch: Partial<BiometricPrefs>) {
  try {
    const current = loadBiometricPrefs();
    window.localStorage.setItem(BIOMETRIC_STORAGE_KEY, JSON.stringify({ ...current, ...patch }));
  } catch {
    // Ignore storage unavailability
  }
}

const ROOT_SCREENS = new Set<ScreenId>(['C1', 'A1', 'B1']);

const AppContext = createContext<AppContextValue | null>(null);

export interface AppProviderProps {
  children: React.ReactNode;
  initialScreen?: ScreenId;
  initialQrisTab?: 'scan' | 'tampil';
  initialServiceActorRole?: UserRole;
  initialPendingAuth?: PendingAuthChallenge | null;
}

export const AppProvider: React.FC<AppProviderProps> = ({
  children,
  initialScreen = 'C1',
  initialQrisTab = 'scan',
  initialServiceActorRole = 'anak',
  initialPendingAuth = null,
}) => {
  const [screen, setScreen] = useState<ScreenId>(initialScreen);
  const [history, setHistory] = useState<ScreenId[]>([initialScreen]);
  const [toast, setToast] = useState<string | null>(null);
  const toastTimer = useRef<number | null>(null);

  const [family, setFamily] = useState<FamilySettings>(() => {
    const prefs = loadBiometricPrefs();
    return { ...INITIAL_FAMILY, biometricApproval: prefs.ortu };
  });
  const [childrenMap, setChildrenMap] = useState<Record<ChildId, ChildProfile>>(() => {
    const prefs = loadBiometricPrefs();
    const cloned = structuredClone(INITIAL_CHILDREN);
    cloned.raka.biometricEnabled = prefs.raka;
    cloned.nayla.biometricEnabled = prefs.nayla;
    return cloned;
  });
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
  const [serviceActorRole, setServiceActorRole] = useState<UserRole>(initialServiceActorRole);

  const openService = (target: 'S1' | 'S2' | 'S3' | 'S4' | 'S5', role: UserRole) => {
    setServiceActorRole(role);
    go(target);
  };

  // Modals
  const [pendingAuth, setPendingAuth] = useState<PendingAuthChallenge | null>(initialPendingAuth);
  const pendingAuthCallbackRef = useRef<(() => void) | null>(null);
  const [receiptModalTxId, setReceiptModalTxId] = useState<string | null>(null);
  const [logoutConfirmOpen, setLogoutConfirmOpen] = useState<boolean>(false);
  const [qrisTab, setQrisTab] = useState<'scan' | 'tampil'>(initialQrisTab);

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
    setFamily((prev) => {
      const next: FamilySettings = { ...prev, ...patch };
      if (typeof patch.parentName === 'string' && patch.familyCode === undefined) {
        next.familyCode = generateFamilyCode(patch.parentName);
      }
      return next;
    });
    if (typeof patch.biometricApproval === 'boolean') {
      saveBiometricPrefs({ ortu: patch.biometricApproval });
      showToast(
        patch.biometricApproval
          ? 'Verifikasi Biometrik Anda diaktifkan'
          : 'Verifikasi Biometrik Anda dinonaktifkan'
      );
    }
  };

  const openAuthChallenge = (
    actorRole: 'ortu' | 'anak',
    summaryTitle: string,
    amount: number,
    onVerified: () => void,
    initialModeOverride?: 'biometric' | 'pin'
  ) => {
    const child = childrenMap[activeAnakId];
    const actorLabel = actorRole === 'ortu' ? family.parentName : child.name;
    const expectedPin = actorRole === 'ortu' ? family.approvalPin : child.pin;
    const initialMode =
      initialModeOverride ??
      (actorRole === 'ortu'
        ? family.biometricApproval
          ? 'biometric'
          : 'pin'
        : child.biometricEnabled
          ? 'biometric'
          : 'pin');

    pendingAuthCallbackRef.current = onVerified;
    setPendingAuth({
      actorRole,
      actorLabel,
      summaryTitle,
      amount,
      initialMode,
      expectedPin,
    });
  };

  const cancelPendingAuth = () => {
    pendingAuthCallbackRef.current = null;
    setPendingAuth(null);
  };

  const navStateRef = useRef({
    screen,
    history,
    pendingAuth,
    receiptModalTxId,
    logoutConfirmOpen,
  });
  navStateRef.current = {
    screen,
    history,
    pendingAuth,
    receiptModalTxId,
    logoutConfirmOpen,
  };

  const handleHardwareBack = (): boolean => {
    const cur = navStateRef.current;
    if (cur.pendingAuth) {
      cancelPendingAuth();
      return true;
    }
    if (cur.receiptModalTxId) {
      setReceiptModalTxId(null);
      return true;
    }
    if (cur.logoutConfirmOpen) {
      setLogoutConfirmOpen(false);
      return true;
    }
    if (!ROOT_SCREENS.has(cur.screen) && cur.history.length > 1) {
      back();
      return true;
    }
    return false;
  };

  const completeBiometricAuth = () => {
    const cb = pendingAuthCallbackRef.current;
    pendingAuthCallbackRef.current = null;
    setPendingAuth(null);
    cb?.();
  };

  const confirmPinAuth = (pinInput: string): boolean => {
    if (!pendingAuth || pinInput !== pendingAuth.expectedPin) {
      return false;
    }
    const cb = pendingAuthCallbackRef.current;
    pendingAuthCallbackRef.current = null;
    setPendingAuth(null);
    cb?.();
    return true;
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
    const targetAnakId = activeAnakId;
    const child = childrenMap[targetAnakId];
    const remainingDaily = Math.max(0, child.limits.daily - child.spentToday);
    const newRemaining = remainingDaily - amount;

    openAuthChallenge('anak', `Bayar QRIS • ${merchant}`, amount, () => {
      const txId = `tx-${Date.now()}`;
      const receiptNo = `SB-2026-${Math.floor(1000 + Math.random() * 9000)}`;

      setChildrenMap((prev) => {
        const c = prev[targetAnakId];
        const nextWeekly = [...c.weeklySpendingK];
        nextWeekly[6] = nextWeekly[6] + Math.round(amount / 1000);
        return {
          ...prev,
          [targetAnakId]: {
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
          childId: targetAnakId,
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
    });
    return true;
  };

  const payQrisCpm = (merchant: string, amount: number, cpmCode: string): boolean => {
    const err = validateOutflow(amount, activeAnakId);
    if (err) {
      showToast(err);
      return false;
    }
    const targetAnakId = activeAnakId;
    const child = childrenMap[targetAnakId];
    const remainingDaily = Math.max(0, child.limits.daily - child.spentToday);
    const newRemaining = remainingDaily - amount;
    const newSaldo = child.saldo - amount;

    openAuthChallenge('anak', `QRIS Tampil • ${merchant}`, amount, () => {
      const txId = `tx-cpm-${Date.now()}`;
      const receiptNo = `CPM-${Math.floor(100000 + Math.random() * 899999)}`;

      setChildrenMap((prev) => {
        const c = prev[targetAnakId];
        const nextWeekly = [...c.weeklySpendingK];
        nextWeekly[6] = nextWeekly[6] + Math.round(amount / 1000);
        return {
          ...prev,
          [targetAnakId]: {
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
          childId: targetAnakId,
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
    });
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
    const targetAnakId = activeAnakId;
    const child = childrenMap[targetAnakId];
    const remainingDaily = Math.max(0, child.limits.daily - child.spentToday);
    const newRemaining = remainingDaily - amount;
    const newSaldo = child.saldo - amount;
    const isEducation = serviceName.includes('Kampus') || serviceName.includes('Buku');

    openAuthChallenge('anak', `Bayar VA • ${serviceName}`, amount, () => {
      const txId = `tx-va-${Date.now()}`;
      const receiptNo = `VA-${Math.floor(100000 + Math.random() * 899999)}`;

      setChildrenMap((prev) => {
        const c = prev[targetAnakId];
        const nextWeekly = [...c.weeklySpendingK];
        nextWeekly[6] = nextWeekly[6] + Math.round(amount / 1000);
        return {
          ...prev,
          [targetAnakId]: {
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
          childId: targetAnakId,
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
    });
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
    const targetAnakId = activeAnakId;
    const sender = childrenMap[targetAnakId];
    const newSaldo = sender.saldo - amount;
    const remainingAfter = Math.max(0, sender.limits.daily - (sender.spentToday + amount));

    openAuthChallenge('anak', `Transfer ke ${recipientName}`, amount, () => {
      const receiptNo = `TF-${Math.floor(100000 + Math.random() * 899999)}`;

      setChildrenMap((prev) => {
        const next = { ...prev };
        const nextWeekly = [...prev[targetAnakId].weeklySpendingK];
        nextWeekly[6] = nextWeekly[6] + Math.round(amount / 1000);
        next[targetAnakId] = {
          ...prev[targetAnakId],
          saldo: newSaldo,
          spentToday: prev[targetAnakId].spentToday + amount,
          spentMonth: prev[targetAnakId].spentMonth + amount,
          weeklySpendingK: nextWeekly,
        };
        if (recipientChildId && recipientChildId !== targetAnakId) {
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
          childId: targetAnakId,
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

      if (recipientChildId && recipientChildId !== targetAnakId) {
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
    });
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
    const targetAnakId = activeAnakId;
    const sender = childrenMap[targetAnakId];
    const cleanAcc = accountNumber.replace(/\D/g, '');
    if (cleanAcc.length < 8) {
      showToast('Nomor rekening tujuan minimal 8 digit angka.');
      return false;
    }
    if (recipientName.trim().length < 2) {
      showToast('Masukkan nama pemilik rekening penerima.');
      return false;
    }
    const err = validateOutflow(amount, targetAnakId);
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
    const cleanRecipient = recipientName.trim();
    const maskedAcc = cleanAcc.length > 4 ? `•••• ${cleanAcc.slice(-4)}` : cleanAcc;

    openAuthChallenge('anak', `Transfer ${bankName} • ${cleanRecipient}`, totalDebit, () => {
      const receiptNo = `BF-${Math.floor(100000 + Math.random() * 899999)}`;

      setChildrenMap((prev) => {
        const c = prev[targetAnakId];
        const nextWeekly = [...c.weeklySpendingK];
        nextWeekly[6] = nextWeekly[6] + Math.round(amount / 1000);
        return {
          ...prev,
          [targetAnakId]: {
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
          childId: targetAnakId,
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
    });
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
    go('B7');
  };

  const requestApprove = (reqId: string) => {
    setActiveRequestId(reqId);
    const req = requests.find((r) => r.id === reqId);
    if (!req || req.status !== 'Menunggu') return;
    if (req.amount > family.parentBalance) {
      showToast('Saldo Utama Anda tidak mencukupi. Silakan Top-Up terlebih dahulu.');
      return;
    }
    if (family.biometricApproval) {
      openAuthChallenge(
        'ortu',
        `Setujui Permintaan ${req.childName}`,
        req.amount,
        () => executeApprove(reqId),
        'biometric'
      );
    } else if (family.pinForApproval) {
      openAuthChallenge(
        'ortu',
        `Setujui Permintaan ${req.childName}`,
        req.amount,
        () => executeApprove(reqId),
        'pin'
      );
    } else {
      executeApprove(reqId);
    }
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
    openAuthChallenge('ortu', `Kirim Uang Saku ke ${child.name}`, amount, () => {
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
    });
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

  const updateChildProfile = (
    childId: ChildId,
    patch: Partial<Pick<ChildProfile, 'name' | 'level' | 'email' | 'phone' | 'avatarColor' | 'avatarEmoji'>>
  ) => {
    setChildrenMap((prev) => ({
      ...prev,
      [childId]: {
        ...prev[childId],
        ...patch,
      },
    }));
  };

  const changePin = (
    role: UserRole,
    oldPin: string,
    newPin: string,
    confirmPin: string
  ): { ok: boolean; error?: string } => {
    const currentPin = role === 'ortu' ? family.approvalPin : childrenMap[activeAnakId].pin;
    if (oldPin.trim() !== currentPin) {
      return { ok: false, error: 'PIN lama tidak sesuai.' };
    }
    if (!/^\d{6}$/.test(newPin)) {
      return { ok: false, error: 'PIN baru harus tepat 6 digit angka.' };
    }
    if (newPin === oldPin) {
      return { ok: false, error: 'PIN baru harus berbeda dari PIN lama.' };
    }
    if (newPin !== confirmPin) {
      return { ok: false, error: 'Konfirmasi PIN baru tidak cocok.' };
    }
    if (role === 'ortu') {
      setFamily((prev) => ({ ...prev, approvalPin: newPin }));
      showToast('PIN transaksi Orang Tua berhasil diperbarui!');
    } else {
      const cid = activeAnakId;
      setChildrenMap((prev) => ({
        ...prev,
        [cid]: { ...prev[cid], pin: newPin },
      }));
      showToast('PIN transaksi kamu berhasil diperbarui!');
    }
    return { ok: true };
  };

  const toggleAnakSetting = (
    childId: ChildId,
    key: 'remindReceipt' | 'remindLimitLow' | 'biometricEnabled'
  ) => {
    const nextVal = !childrenMap[childId][key];
    setChildrenMap((prev) => ({
      ...prev,
      [childId]: {
        ...prev[childId],
        [key]: nextVal,
      },
    }));
    if (key === 'biometricEnabled') {
      saveBiometricPrefs({ [childId]: nextVal });
      showToast(
        nextVal
          ? `Verifikasi Biometrik ${childrenMap[childId].name} diaktifkan`
          : `Verifikasi Biometrik ${childrenMap[childId].name} dinonaktifkan`
      );
    }
  };

  const markTxNormal = (txId: string) => {
    setTransactions((prev) =>
      prev.map((t) => (t.id === txId ? { ...t, markedNormal: true } : t))
    );
    showToast('Transaksi ditandai wajar');
    go('B3');
  };

  const validateActorSpend = (role: UserRole, amount: number, targetAnakId: ChildId): string | null => {
    if (role === 'ortu') {
      if (!Number.isFinite(amount) || amount < 1000) return 'Minimal transaksi Rp 1.000';
      if (amount > family.parentBalance) {
        return `Saldo Utama Anda tidak mencukupi (${formatRp(family.parentBalance)}). Silakan Top-Up terlebih dahulu.`;
      }
      return null;
    }
    return validateOutflow(amount, targetAnakId);
  };

  const commitActorOutflow = (
    role: UserRole,
    targetAnakId: ChildId,
    totalDebit: number,
    spendForLimit: number,
    tx: Omit<Transaction, 'id' | 'dateIso' | 'dayGroup' | 'timeLabel'>
  ) => {
    if (role === 'ortu') {
      setFamily((prev) => ({ ...prev, parentBalance: Math.max(0, prev.parentBalance - totalDebit) }));
    } else {
      setChildrenMap((prev) => {
        const c = prev[targetAnakId];
        const nextWeekly = [...c.weeklySpendingK];
        nextWeekly[6] = nextWeekly[6] + Math.round(spendForLimit / 1000);
        return {
          ...prev,
          [targetAnakId]: {
            ...c,
            saldo: Math.max(0, c.saldo - totalDebit),
            spentToday: c.spentToday + spendForLimit,
            spentMonth: c.spentMonth + spendForLimit,
            weeklySpendingK: nextWeekly,
          },
        };
      });
    }
    setTransactions((prev) => [
      {
        ...tx,
        id: `tx-srv-${Date.now()}-${Math.floor(Math.random() * 100)}`,
        actorRole: role,
        timeLabel: 'Hari ini, baru saja',
        dateIso: TODAY_ISO,
        dayGroup: 'Hari ini',
      },
      ...prev,
    ]);
  };

  const payBill = (
    role: UserRole,
    billerName: string,
    customerId: string,
    amount: number,
    adminFee: number
  ): boolean => {
    const cleanId = customerId.replace(/\s+/g, '');
    if (cleanId.length < 6) {
      showToast('Masukkan nomor pelanggan minimal 6 digit.');
      return false;
    }
    const totalDebit = amount + adminFee;
    const targetAnakId = role === 'anak' ? activeAnakId : selectedChildId;
    const err = validateActorSpend(role, totalDebit, targetAnakId);
    if (err) {
      showToast(err);
      return false;
    }
    const receiptNo = `BL-${Math.floor(100000 + Math.random() * 899999)}`;
    const isEdu = billerName.includes('Kampus');
    const remainBal =
      role === 'ortu'
        ? family.parentBalance - totalDebit
        : childrenMap[targetAnakId].saldo - totalDebit;

    openAuthChallenge(role, `Tagihan ${billerName}`, totalDebit, () => {
      commitActorOutflow(role, targetAnakId, totalDebit, amount, {
        childId: targetAnakId,
        title: billerName,
        subtitle: `ID ${cleanId} • Tagihan rutin`,
        amount: -totalDebit,
        category: isEdu ? 'Pendidikan' : 'Lainnya',
        method: 'Bayar Tagihan',
        hasReceipt: true,
        receiptNo,
        merchantAddress: `${billerName} • ID ${cleanId}`,
        receiptItems: [
          { name: `Tagihan ${billerName}`, qty: 1, price: amount },
          { name: 'Biaya Admin', qty: 1, price: adminFee },
        ],
      });
      setLastAction({
        title: 'Pembayaran Tagihan Berhasil',
        subtitle: `Tagihan ${billerName} untuk ID ${cleanId} telah lunas dibayar.`,
        rows: [
          { label: 'Layanan Tagihan', value: billerName },
          { label: 'ID Pelanggan', value: cleanId },
          { label: 'Nominal Tagihan', value: formatRp(amount) },
          { label: 'Biaya Admin', value: adminFee === 0 ? 'Gratis' : formatRp(adminFee) },
          { label: 'Total Debet', value: formatRp(totalDebit) },
          { label: role === 'ortu' ? 'Sisa Saldo Utama' : 'Sisa saldo kamu', value: formatRp(remainBal) },
        ],
        primaryBack: role === 'ortu' ? 'B1' : 'A1',
        primaryLabel: role === 'ortu' ? 'Kembali ke Ringkasan' : 'Kembali ke Beranda',
        secondaryGo:
          role === 'anak'
            ? { label: 'Lihat Riwayat', screen: 'A2' }
            : { label: 'Bayar Layanan Lain', screen: 'S1' },
      });
      go(role === 'ortu' ? 'B7' : 'A6');
    });
    return true;
  };

  const buyPulsa = (
    role: UserRole,
    operatorName: string,
    phoneNumber: string,
    packageLabel: string,
    price: number
  ): boolean => {
    const cleanPhone = phoneNumber.replace(/\D/g, '');
    if (cleanPhone.length < 10) {
      showToast('Masukkan nomor ponsel minimal 10 digit.');
      return false;
    }
    const targetAnakId = role === 'anak' ? activeAnakId : selectedChildId;
    const err = validateActorSpend(role, price, targetAnakId);
    if (err) {
      showToast(err);
      return false;
    }
    const receiptNo = `PL-${Math.floor(100000 + Math.random() * 899999)}`;
    const remainBal =
      role === 'ortu'
        ? family.parentBalance - price
        : childrenMap[targetAnakId].saldo - price;

    openAuthChallenge(role, `${operatorName} • ${packageLabel}`, price, () => {
      commitActorOutflow(role, targetAnakId, price, price, {
        childId: targetAnakId,
        title: `${operatorName} • ${packageLabel}`,
        subtitle: `Nomor ${cleanPhone}`,
        amount: -price,
        category: 'Lainnya',
        method: 'Beli Pulsa',
        hasReceipt: true,
        receiptNo,
        merchantAddress: `${operatorName} Prabayar`,
        receiptItems: [{ name: `${operatorName} ${packageLabel} (${cleanPhone})`, qty: 1, price }],
      });
      setLastAction({
        title: 'Pembelian Berhasil',
        subtitle: `${packageLabel} ${operatorName} langsung aktif ke nomor ${cleanPhone}.`,
        rows: [
          { label: 'Operator', value: operatorName },
          { label: 'Nomor Tujuan', value: cleanPhone },
          { label: 'Produk', value: packageLabel },
          { label: 'Harga', value: formatRp(price) },
          { label: role === 'ortu' ? 'Sisa Saldo Utama' : 'Sisa saldo kamu', value: formatRp(remainBal) },
        ],
        primaryBack: role === 'ortu' ? 'B1' : 'A1',
        primaryLabel: role === 'ortu' ? 'Kembali ke Ringkasan' : 'Kembali ke Beranda',
        secondaryGo:
          role === 'anak'
            ? { label: 'Lihat Riwayat', screen: 'A2' }
            : { label: 'Isi Pulsa Lagi', screen: 'S2' },
      });
      go(role === 'ortu' ? 'B7' : 'A6');
    });
    return true;
  };

  const createSplitBill = (
    role: UserRole,
    title: string,
    totalAmount: number,
    participants: { name: string; share: number; isSelf?: boolean }[]
  ): boolean => {
    if (title.trim().length < 2) {
      showToast('Masukkan nama tagihan patungan minimal 2 karakter.');
      return false;
    }
    if (participants.length < 2 || totalAmount < 2000) {
      showToast('Pilih minimal 2 peserta patungan dengan total min. Rp 2.000.');
      return false;
    }
    const shareSum = participants.reduce((acc, p) => acc + p.share, 0);
    if (shareSum !== totalAmount) {
      showToast(`Total pembagian (${formatRp(shareSum)}) harus sama dengan ${formatRp(totalAmount)}.`);
      return false;
    }
    const selfItem = participants.find((p) => p.isSelf) || participants[0];
    if (selfItem.share < 1000) {
      showToast('Porsi pembayaran Anda minimal Rp 1.000.');
      return false;
    }
    const targetAnakId = role === 'anak' ? activeAnakId : selectedChildId;
    const err = validateActorSpend(role, selfItem.share, targetAnakId);
    if (err) {
      showToast(err);
      return false;
    }
    const receiptNo = `SB-${Math.floor(100000 + Math.random() * 899999)}`;
    const others = participants.filter((p) => p !== selfItem);
    const remainBal =
      role === 'ortu'
        ? family.parentBalance - selfItem.share
        : childrenMap[targetAnakId].saldo - selfItem.share;

    openAuthChallenge(role, `Split Bill • ${title.trim()}`, selfItem.share, () => {
      commitActorOutflow(role, targetAnakId, selfItem.share, selfItem.share, {
        childId: targetAnakId,
        title: `Split Bill • ${title.trim()}`,
        subtitle: `${participants.length} peserta • Total ${formatRp(totalAmount)}`,
        amount: -selfItem.share,
        category: 'Makan & Minum',
        method: 'Split Bill',
        hasReceipt: true,
        receiptNo,
        merchantAddress: `Patungan ${participants.length} orang`,
        receiptItems: participants.map((p) => ({
          name: `${p.name}${p.isSelf ? ' (Lunas)' : ' (Ditagih)'}`,
          qty: 1,
          price: p.share,
        })),
      });
      setLastAction({
        title: 'Split Bill Terkirim',
        subtitle: `Porsi ${formatRp(selfItem.share)} lunas dan pengingat patungan dikirim ke ${others.length} peserta lainnya.`,
        rows: [
          { label: 'Judul Patungan', value: title.trim() },
          { label: 'Total Tagihan', value: formatRp(totalAmount) },
          { label: 'Porsi Dibayar', value: formatRp(selfItem.share) },
          { label: 'Peserta Lain', value: others.map((o) => `${o.name} (${formatRp(o.share)})`).join(', ') },
          { label: role === 'ortu' ? 'Sisa Saldo Utama' : 'Sisa saldo kamu', value: formatRp(remainBal) },
        ],
        primaryBack: role === 'ortu' ? 'B1' : 'A1',
        primaryLabel: role === 'ortu' ? 'Kembali ke Ringkasan' : 'Kembali ke Beranda',
        secondaryGo:
          role === 'anak'
            ? { label: 'Lihat Riwayat', screen: 'A2' }
            : { label: 'Buat Split Bill Lagi', screen: 'S3' },
      });
      go(role === 'ortu' ? 'B7' : 'A6');
    });
    return true;
  };

  const sendGift = (
    role: UserRole,
    recipientLabel: string,
    recipientChildId: ChildId | null,
    amount: number,
    cardTheme: string,
    message: string
  ): boolean => {
    if (amount < 5000) {
      showToast('Minimal nominal hadiah Rp 5.000.');
      return false;
    }
    const targetAnakId = role === 'anak' ? activeAnakId : selectedChildId;
    const err = validateActorSpend(role, amount, targetAnakId);
    if (err) {
      showToast(err);
      return false;
    }
    const senderName = role === 'ortu' ? family.parentName : childrenMap[activeAnakId].name;
    const cleanMsg = message.trim() || 'Semoga hari ini menyenangkan!';
    const receiptNo = `GF-${Math.floor(100000 + Math.random() * 899999)}`;
    const remainBal =
      role === 'ortu'
        ? family.parentBalance - amount
        : childrenMap[targetAnakId].saldo - amount;

    openAuthChallenge(role, `Kirim Hadiah ke ${recipientLabel}`, amount, () => {
      commitActorOutflow(role, targetAnakId, amount, amount, {
        childId: targetAnakId,
        title: `Hadiah ke ${recipientLabel}`,
        subtitle: `${cardTheme} • "${cleanMsg}"`,
        amount: -amount,
        category: 'Transfer',
        method: 'Gift Keluarga',
        hasReceipt: true,
        receiptNo,
        merchantAddress: `Kartu Ucapan • ${cardTheme}`,
        receiptItems: [{ name: `Hadiah ${cardTheme} ke ${recipientLabel}`, qty: 1, price: amount }],
      });

      if (recipientChildId && (role === 'ortu' || recipientChildId !== targetAnakId)) {
        setChildrenMap((prev) => ({
          ...prev,
          [recipientChildId]: {
            ...prev[recipientChildId],
            saldo: prev[recipientChildId].saldo + amount,
          },
        }));
        setTransactions((prev) => [
          {
            id: `tx-gift-in-${Date.now()}`,
            childId: recipientChildId,
            actorRole: 'anak',
            title: `Hadiah dari ${senderName}`,
            subtitle: `${cardTheme} • "${cleanMsg}"`,
            amount,
            category: 'Transfer',
            timeLabel: 'Hari ini, baru saja',
            dateIso: TODAY_ISO,
            dayGroup: 'Hari ini',
            method: 'Gift Keluarga',
            hasReceipt: true,
            receiptNo,
          },
          ...prev,
        ]);
      }

      setLastAction({
        title: 'Hadiah Berhasil Dikirim',
        subtitle: `Hadiah spesial ${formatRp(amount)} beserta kartu "${cardTheme}" sudah dikirim ke ${recipientLabel}.`,
        rows: [
          { label: 'Penerima', value: recipientLabel },
          { label: 'Tema Kartu', value: cardTheme },
          { label: 'Ucapan', value: cleanMsg },
          { label: 'Nominal Hadiah', value: formatRp(amount) },
          { label: role === 'ortu' ? 'Sisa Saldo Utama' : 'Sisa saldo kamu', value: formatRp(remainBal) },
        ],
        primaryBack: role === 'ortu' ? 'B1' : 'A1',
        primaryLabel: role === 'ortu' ? 'Kembali ke Ringkasan' : 'Kembali ke Beranda',
        secondaryGo:
          role === 'anak'
            ? { label: 'Lihat Riwayat', screen: 'A2' }
            : { label: 'Kirim Hadiah Lagi', screen: 'S4' },
      });
      go(role === 'ortu' ? 'B7' : 'A6');
    });
    return true;
  };

  const transferEwallet = (
    role: UserRole,
    provider: string,
    phoneNumber: string,
    recipientName: string,
    amount: number
  ): boolean => {
    const EWALLET_FEE = 1000;
    const cleanPhone = phoneNumber.replace(/\D/g, '');
    if (cleanPhone.length < 10) {
      showToast('Masukkan nomor HP akun e-wallet minimal 10 digit.');
      return false;
    }
    const cleanName = recipientName.trim() || `Akun ${provider}`;
    const totalDebit = amount + EWALLET_FEE;
    const targetAnakId = role === 'anak' ? activeAnakId : selectedChildId;
    const err = validateActorSpend(role, totalDebit, targetAnakId);
    if (err) {
      showToast(err);
      return false;
    }
    const receiptNo = `EW-${Math.floor(100000 + Math.random() * 899999)}`;
    const remainBal =
      role === 'ortu'
        ? family.parentBalance - totalDebit
        : childrenMap[targetAnakId].saldo - totalDebit;

    openAuthChallenge(role, `Transfer ${provider} • ${cleanName}`, totalDebit, () => {
      commitActorOutflow(role, targetAnakId, totalDebit, amount, {
        childId: targetAnakId,
        title: `Transfer ${provider} • ${cleanName}`,
        subtitle: `${provider} ${cleanPhone}`,
        amount: -totalDebit,
        category: 'Transfer',
        method: 'Transfer E-Wallet',
        hasReceipt: true,
        receiptNo,
        merchantAddress: `${provider} • ${cleanPhone}`,
        receiptItems: [
          { name: `Top-Up ${provider} (${cleanName})`, qty: 1, price: amount },
          { name: 'Biaya Admin', qty: 1, price: EWALLET_FEE },
        ],
      });
      setLastAction({
        title: 'Transfer E-Wallet Berhasil',
        subtitle: `Saldo ${formatRp(amount)} telah masuk ke akun ${provider} atas nama ${cleanName}.`,
        rows: [
          { label: 'E-Wallet', value: provider },
          { label: 'Nomor Tujuan', value: cleanPhone },
          { label: 'Nama Penerima', value: cleanName },
          { label: 'Nominal', value: formatRp(amount) },
          { label: 'Biaya Admin', value: formatRp(EWALLET_FEE) },
          { label: 'Total Debet', value: formatRp(totalDebit) },
          { label: role === 'ortu' ? 'Sisa Saldo Utama' : 'Sisa saldo kamu', value: formatRp(remainBal) },
        ],
        primaryBack: role === 'ortu' ? 'B1' : 'A1',
        primaryLabel: role === 'ortu' ? 'Kembali ke Ringkasan' : 'Kembali ke Beranda',
        secondaryGo:
          role === 'anak'
            ? { label: 'Lihat Riwayat', screen: 'A2' }
            : { label: 'Transfer E-Wallet Lagi', screen: 'S5' },
      });
      go(role === 'ortu' ? 'B7' : 'A6');
    });
    return true;
  };

  const resetDemo = () => {
    try {
      window.localStorage.removeItem(BIOMETRIC_STORAGE_KEY);
    } catch {
      // Ignore storage unavailability
    }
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
    pendingAuthCallbackRef.current = null;
    setPendingAuth(null);
    setReceiptModalTxId(null);
    setLogoutConfirmOpen(false);
    showToast('Data dikembalikan ke kondisi awal');
  };

  const value = useMemo<AppContextValue>(
    () => ({
      screen,
      go,
      back,
      handleHardwareBack,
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
      serviceActorRole,
      openService,
      transactions,
      goals,
      requests,
      parentTopUps,
      paymentMethods,
      lastAction,
      pendingAuth,
      cancelPendingAuth,
      completeBiometricAuth,
      confirmPinAuth,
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
      rejectRequest,
      sendAllowance,
      topUpParentBalance,
      setDefaultPaymentMethod,
      togglePaymentMethod,
      addParentPaymentMethod,
      removeParentPaymentMethod,
      updateLimits,
      updateChildProfile,
      changePin,
      toggleAnakSetting,
      markTxNormal,
      payBill,
      buyPulsa,
      createSplitBill,
      sendGift,
      transferEwallet,
      resetDemo,
    }),
    [
      screen,
      history,
      toast,
      family,
      childrenMap,
      activeAnakId,
      selectedChildId,
      activeTxId,
      activeGoalId,
      activeRequestId,
      serviceActorRole,
      transactions,
      goals,
      requests,
      parentTopUps,
      paymentMethods,
      lastAction,
      pendingAuth,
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
