import {
  ChildId,
  ChildProfile,
  FamilySettings,
  MoneyRequest,
  ParentTopUpRecord,
  SavingsGoal,
  Transaction,
} from '../types/sakubareng';

export const INITIAL_FAMILY: FamilySettings = {
  parentName: 'Ibu Sari',
  familyName: 'Keluarga Sari',
  familyCode: 'SARI-2026',
  parentBalance: 5_500_000,
  weeklyDigest: true,
  pinForApproval: true,
  approvalPin: '123456',
};

export const INITIAL_PARENT_TOPUPS: ParentTopUpRecord[] = [
  {
    id: 'tu1',
    methodLabel: 'BCA Virtual Account',
    category: 'Transfer Bank / VA',
    amount: 2_000_000,
    fee: 0,
    paymentCode: '8801081234567890',
    status: 'Berhasil',
    timeLabel: 'Kemarin, 14.20',
  },
  {
    id: 'tu2',
    methodLabel: 'GoPay',
    category: 'E-Wallet',
    amount: 500_000,
    fee: 1500,
    paymentCode: 'GP-SB-904122',
    status: 'Berhasil',
    timeLabel: '3 hari lalu',
  },
];

export const INITIAL_CHILDREN: Record<ChildId, ChildProfile> = {
  raka: {
    id: 'raka',
    name: 'Raka',
    level: 'Mahasiswa',
    saldo: 1250000,
    spentToday: 45000,
    spentMonth: 640000,
    weeklySpendingK: [55, 80, 35, 100, 60, 90, 45],
    limits: {
      daily: 100000,
      monthly: 1500000,
      perTx: 250000,
      routineAmount: 500000,
      routineSchedule: 'Setiap Senin',
      routineAuto: true,
      requireReceipt: true,
      notifyEveryTx: true,
      blockLateReceipt: false,
    },
    remindReceipt: true,
    remindLimitLow: true,
  },
  nayla: {
    id: 'nayla',
    name: 'Nayla',
    level: 'SMA',
    saldo: 475000,
    spentToday: 25000,
    spentMonth: 320000,
    weeklySpendingK: [25, 40, 32, 55, 30, 48, 25],
    limits: {
      daily: 75000,
      monthly: 1000000,
      perTx: 150000,
      routineAmount: 300000,
      routineSchedule: 'Setiap Senin',
      routineAuto: true,
      requireReceipt: true,
      notifyEveryTx: true,
      blockLateReceipt: false,
    },
    remindReceipt: true,
    remindLimitLow: true,
  },
};

export const INITIAL_GOALS: SavingsGoal[] = [
  {
    id: 'g1',
    childId: 'raka',
    title: 'Laptop Baru',
    current: 3100000,
    target: 5000000,
    targetDate: 'Mar 2027',
    accent: 'lime',
  },
  {
    id: 'g2',
    childId: 'raka',
    title: 'Liburan Semester',
    current: 450000,
    target: 1500000,
    targetDate: 'Jun 2027',
    accent: 'mint',
  },
  {
    id: 'g3',
    childId: 'raka',
    title: 'Dana Darurat',
    current: 800000,
    target: 1000000,
    targetDate: 'Des 2026',
    accent: 'yellow',
  },
  {
    id: 'g4',
    childId: 'nayla',
    title: 'Sepatu Olahraga',
    current: 320000,
    target: 600000,
    targetDate: 'Feb 2027',
    accent: 'magenta',
  },
  {
    id: 'g5',
    childId: 'nayla',
    title: 'Tabungan UTBK',
    current: 500000,
    target: 1000000,
    targetDate: 'Mei 2027',
    accent: 'violet',
  },
];

export const INITIAL_TRANSACTIONS: Transaction[] = [
  {
    id: 'tx1',
    childId: 'raka',
    title: 'Kantin Kampus Amikom',
    subtitle: 'Makan siang • 12.10',
    amount: -18000,
    category: 'Makan & Minum',
    timeLabel: 'Hari ini, 12.10',
    dayGroup: 'Hari ini',
    method: 'Pembayaran QRIS',
    hasReceipt: true,
    receiptNo: 'SB-20261113-0042',
    merchantAddress: 'Jl. Ring Road Utara, Sleman',
    receiptItems: [
      { name: 'Nasi Ayam Geprek', qty: 1, price: 15000 },
      { name: 'Es Teh Manis', qty: 1, price: 3000 },
    ],
  },
  {
    id: 'tx2',
    childId: 'raka',
    title: 'Fotokopi & Print',
    subtitle: 'Tugas kuliah • 09.45',
    amount: -12000,
    category: 'Pendidikan',
    timeLabel: 'Hari ini, 09.45',
    dayGroup: 'Hari ini',
    method: 'Pembayaran QRIS',
    hasReceipt: false,
  },
  {
    id: 'tx3',
    childId: 'raka',
    title: 'Uang Saku Mingguan',
    subtitle: 'Dari Ibu Sari',
    amount: 500000,
    category: 'Uang Saku',
    timeLabel: 'Kemarin, 08.00',
    dayGroup: 'Kemarin',
    method: 'Uang Saku Otomatis',
    hasReceipt: true,
    receiptNo: 'US-20261112-0001',
  },
  {
    id: 'tx4',
    childId: 'raka',
    title: 'Transfer ke Nayla',
    subtitle: 'Jajan bareng',
    amount: -25000,
    category: 'Transfer',
    timeLabel: 'Kemarin, 15.20',
    dayGroup: 'Kemarin',
    method: 'Transfer Keluarga',
    hasReceipt: true,
    receiptNo: 'TF-20261112-0018',
  },
  {
    id: 'tx5',
    childId: 'raka',
    title: 'Toko Buku Gramedia',
    subtitle: 'Buku Basis Data',
    amount: -85000,
    category: 'Pendidikan',
    timeLabel: 'Kemarin, 18.20',
    dayGroup: 'Kemarin',
    method: 'Pembayaran QRIS',
    hasReceipt: false,
  },
  {
    id: 'tx6',
    childId: 'nayla',
    title: 'Koperasi Sekolah SMA',
    subtitle: 'Alat tulis & snack • 10.15',
    amount: -25000,
    category: 'Makan & Minum',
    timeLabel: 'Hari ini, 10.15',
    dayGroup: 'Hari ini',
    method: 'Pembayaran QRIS',
    hasReceipt: true,
    receiptNo: 'SB-20261113-0039',
    merchantAddress: 'SMA Negeri 3 Yogyakarta',
    receiptItems: [
      { name: 'Roti Cokelat', qty: 1, price: 10000 },
      { name: 'Buku Tulis Pack', qty: 1, price: 15000 },
    ],
  },
  {
    id: 'tx7',
    childId: 'nayla',
    title: 'Transfer dari Raka',
    subtitle: 'Jajan bareng',
    amount: 25000,
    category: 'Transfer',
    timeLabel: 'Kemarin, 15.20',
    dayGroup: 'Kemarin',
    method: 'Transfer Keluarga',
    hasReceipt: true,
    receiptNo: 'TF-20261112-0018',
  },
];

export const INITIAL_REQUESTS: MoneyRequest[] = [
  {
    id: 'req1',
    childId: 'raka',
    childName: 'Raka',
    amount: 150000,
    reason: 'Beli buku Basis Data dan biaya print laporan',
    category: 'Pendidikan',
    status: 'Menunggu',
    timeLabel: 'Hari ini',
    hasPhotoProof: true,
  },
  {
    id: 'req2',
    childId: 'raka',
    childName: 'Raka',
    amount: 75000,
    reason: 'Iuran kelompok proyek pemrograman web',
    category: 'Pendidikan',
    status: 'Menunggu',
    timeLabel: 'Kemarin',
  },
  {
    id: 'req3',
    childId: 'raka',
    childName: 'Raka',
    amount: 100000,
    reason: 'Uang transport praktikum luar kampus',
    category: 'Lainnya',
    status: 'Disetujui',
    timeLabel: '3 hari lalu',
  },
  {
    id: 'req4',
    childId: 'raka',
    childName: 'Raka',
    amount: 200000,
    reason: 'Servis laptop',
    category: 'Darurat',
    status: 'Ditolak',
    timeLabel: '5 hari lalu',
    parentNote: 'Pakai dulu tabungan dana darurat ya.',
  },
  {
    id: 'req5',
    childId: 'nayla',
    childName: 'Nayla',
    amount: 50000,
    reason: 'Beli buku LKS Matematika dan alat tulis',
    category: 'Pendidikan',
    status: 'Menunggu',
    timeLabel: 'Hari ini',
  },
];

export function formatRp(n: number): string {
  const abs = Math.abs(Math.round(n));
  return 'Rp ' + abs.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

export function formatRb(n: number): string {
  const abs = Math.abs(n);
  if (abs >= 1_000_000) {
    const jt = abs / 1_000_000;
    return `Rp ${Number.isInteger(jt) ? jt : jt.toFixed(1).replace('.0', '')}jt`;
  }
  return `Rp ${Math.round(abs / 1000)}rb`;
}

export function formatChartK(valK: number): string {
  if (valK >= 1000) {
    const jt = valK / 1000;
    return `${Number.isInteger(jt) ? jt : jt.toFixed(1).replace('.0', '')}jt`;
  }
  return `${valK}rb`;
}
