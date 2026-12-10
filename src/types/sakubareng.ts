export type ScreenId =
  | 'C1' | 'C2' | 'C3' | 'C4' | 'C5' | 'C6' | 'C7' | 'C8'
  | 'A1' | 'A2' | 'A3' | 'A4' | 'A5' | 'A6' | 'A7' | 'A8' | 'A9' | 'A10' | 'A11' | 'A12' | 'A13' | 'A14' | 'A15'
  | 'B1' | 'B2' | 'B3' | 'B4' | 'B5' | 'B6' | 'B7' | 'B8' | 'B9' | 'B10' | 'B11' | 'B12'
  | 'S1' | 'S2' | 'S3' | 'S4' | 'S5';

export type UserRole = 'anak' | 'ortu';
export type ChildId = 'raka' | 'nayla';

export type TxCategory = 'Makan & Minum' | 'Pendidikan' | 'Transfer' | 'Uang Saku' | 'Lainnya';
export type RequestCategory = 'Pendidikan' | 'Darurat' | 'Lainnya';
export type RequestStatus = 'Menunggu' | 'Disetujui' | 'Ditolak';

export type TimeRangePreset = '1D' | '1W' | '1M' | '1Y' | 'CUSTOM';

export interface ReceiptItem {
  name: string;
  qty: number;
  price: number;
}

export interface Transaction {
  id: string;
  childId: ChildId;
  actorRole?: UserRole;
  title: string;
  subtitle: string;
  amount: number; // negative for outflow, positive for inflow
  category: TxCategory;
  timeLabel: string;
  dateIso: string; // YYYY-MM-DD
  dayGroup: 'Hari ini' | 'Kemarin' | 'Minggu ini';
  method:
    | 'Pembayaran QRIS'
    | 'QRIS Tampil'
    | 'Virtual Account'
    | 'Transfer Keluarga'
    | 'Transfer Bank'
    | 'Uang Saku Otomatis'
    | 'Persetujuan Orang Tua'
    | 'Bayar Tagihan'
    | 'Beli Pulsa'
    | 'Split Bill'
    | 'Gift Keluarga'
    | 'Transfer E-Wallet';
  hasReceipt: boolean;
  receiptNo?: string;
  merchantAddress?: string;
  receiptItems?: ReceiptItem[];
  markedNormal?: boolean;
}

export interface SavingsGoal {
  id: string;
  childId: ChildId;
  title: string;
  current: number;
  target: number;
  targetDate: string;
  accent: 'lime' | 'mint' | 'violet' | 'yellow' | 'magenta';
}

export interface MoneyRequest {
  id: string;
  childId: ChildId;
  childName: string;
  amount: number;
  reason: string;
  category: RequestCategory;
  status: RequestStatus;
  timeLabel: string;
  hasPhotoProof?: boolean;
  parentNote?: string;
}

export interface ChildLimits {
  daily: number;
  monthly: number;
  perTx: number;
  routineAmount: number;
  routineSchedule: 'Setiap Senin' | 'Setiap Jumat' | 'Tanggal 1';
  routineAuto: boolean;
  requireReceipt: boolean;
  notifyEveryTx: boolean;
  blockLateReceipt: boolean;
}

export type PaymentMethodType = 'bank' | 'ewallet' | 'card';

export interface PaymentMethodItem {
  id: string;
  owner: 'ortu';
  type: PaymentMethodType;
  provider: string;
  accountLabel: string;
  holderName: string;
  accent: 'lime' | 'mint' | 'violet' | 'yellow' | 'magenta';
  isDefault: boolean;
  enabled: boolean;
}

export interface ChildProfile {
  id: ChildId;
  name: string;
  level: string;
  email: string;
  phone: string;
  avatarColor: 'lime' | 'mint' | 'violet' | 'yellow' | 'magenta';
  avatarEmoji: string;
  saldo: number;
  spentToday: number;
  spentMonth: number;
  weeklySpendingK: number[]; // Sen..Min in thousands (rb)
  limits: ChildLimits;
  remindReceipt: boolean;
  remindLimitLow: boolean;
  biometricEnabled: boolean;
  pin: string;
}

export interface FamilySettings {
  parentName: string;
  parentEmail: string;
  parentPhone: string;
  parentAvatarColor: 'lime' | 'mint' | 'violet' | 'yellow' | 'magenta';
  parentAvatarEmoji: string;
  familyName: string;
  familyCode: string;
  parentBalance: number;
  weeklyDigest: boolean;
  pinForApproval: boolean;
  biometricApproval: boolean;
  approvalPin: string;
}

export interface PendingAuthChallenge {
  actorRole: 'ortu' | 'anak';
  actorLabel: string;
  summaryTitle: string;
  amount: number;
  initialMode: 'biometric' | 'pin';
  expectedPin: string;
}

export type ParentTopUpCategory = 'Transfer Bank / VA' | 'Agen / Minimarket' | 'E-Wallet';

export interface ParentTopUpRecord {
  id: string;
  methodLabel: string;
  category: ParentTopUpCategory;
  amount: number;
  fee: number;
  paymentCode: string;
  status: 'Berhasil';
  timeLabel: string;
}

export interface LastActionSummary {
  title: string;
  subtitle: string;
  rows: { label: string; value: string }[];
  primaryBack: ScreenId;
  primaryLabel?: string;
  secondaryGo?: { label: string; screen: ScreenId };
}
