import React from 'react';
import { BarChart3, ChevronRight } from 'lucide-react';
import { NeoBadge } from './NeoBadge';
import { NeoCard } from './NeoCard';
import { NeoQuickChips } from './NeoInput';
import { TODAY_ISO, formatChartK, formatRb, formatRp } from '../../state/mockData';
import { ChildId, TimeRangePreset, Transaction, TxCategory } from '../../types/sakubareng';

export const TIME_RANGE_OPTIONS: { label: string; value: TimeRangePreset }[] = [
  { label: '1 Hari', value: '1D' },
  { label: 'Mingguan', value: '1W' },
  { label: 'Bulanan', value: '1M' },
  { label: 'Tahunan', value: '1Y' },
  { label: 'Custom', value: 'CUSTOM' },
];

export function filterOutflowsByRange(
  transactions: Transaction[],
  childId: ChildId,
  preset: TimeRangePreset,
  customStart: string,
  customEnd: string
): Transaction[] {
  const outflows = transactions.filter((t) => t.childId === childId && t.amount < 0);
  return outflows.filter((t) => {
    const d = t.dateIso || TODAY_ISO;
    if (preset === '1D') return d === TODAY_ISO;
    if (preset === '1W') return d >= '2026-12-04' && d <= TODAY_ISO;
    if (preset === '1M') return d >= '2026-11-11' && d <= TODAY_ISO;
    if (preset === '1Y') return d >= '2026-01-01' && d <= TODAY_ISO;
    if (!customStart || !customEnd || customStart > customEnd) return false;
    return d >= customStart && d <= customEnd;
  });
}

export interface ChartBucket {
  label: string;
  amount: number;
  highlight?: boolean;
}

export function buildBarBuckets(
  outflows: Transaction[],
  preset: TimeRangePreset,
  customStart: string,
  customEnd: string
): ChartBucket[] {
  if (preset === '1D') {
    const slots: ChartBucket[] = [
      { label: 'Pagi', amount: 0 },
      { label: 'Siang', amount: 0 },
      { label: 'Sore', amount: 0 },
      { label: 'Malam', amount: 0 },
    ];
    for (const tx of outflows) {
      const m = tx.timeLabel.match(/(\d{2})\.(\d{2})/);
      const hour = m ? parseInt(m[1], 10) : 14;
      const absAmt = Math.abs(tx.amount);
      if (hour < 11) slots[0].amount += absAmt;
      else if (hour < 15) slots[1].amount += absAmt;
      else if (hour < 18) slots[2].amount += absAmt;
      else slots[3].amount += absAmt;
    }
    slots[2].highlight = true;
    return slots;
  }

  if (preset === '1W') {
    const dates = [
      { iso: '2026-12-04', label: 'Jum' },
      { iso: '2026-12-05', label: 'Sab' },
      { iso: '2026-12-06', label: 'Min' },
      { iso: '2026-12-07', label: 'Sen' },
      { iso: '2026-12-08', label: 'Sel' },
      { iso: '2026-12-09', label: 'Rab' },
      { iso: '2026-12-10', label: 'Kam', highlight: true },
    ];
    return dates.map((d) => ({
      label: d.label,
      highlight: d.highlight,
      amount: outflows
        .filter((tx) => tx.dateIso === d.iso)
        .reduce((acc, tx) => acc + Math.abs(tx.amount), 0),
    }));
  }

  if (preset === '1M') {
    const weeks: ChartBucket[] = [
      { label: 'Mg 1', amount: 0 },
      { label: 'Mg 2', amount: 0 },
      { label: 'Mg 3', amount: 0 },
      { label: 'Mg 4', amount: 0, highlight: true },
    ];
    for (const tx of outflows) {
      const absAmt = Math.abs(tx.amount);
      if (tx.dateIso <= '2026-11-18') weeks[0].amount += absAmt;
      else if (tx.dateIso <= '2026-11-26') weeks[1].amount += absAmt;
      else if (tx.dateIso <= '2026-12-03') weeks[2].amount += absAmt;
      else weeks[3].amount += absAmt;
    }
    return weeks;
  }

  if (preset === '1Y') {
    const pairs: ChartBucket[] = [
      { label: 'Jan-Feb', amount: 0 },
      { label: 'Mar-Apr', amount: 0 },
      { label: 'Mei-Jun', amount: 0 },
      { label: 'Jul-Agt', amount: 0 },
      { label: 'Sep-Okt', amount: 0 },
      { label: 'Nov-Des', amount: 0, highlight: true },
    ];
    for (const tx of outflows) {
      const month = parseInt((tx.dateIso || TODAY_ISO).slice(5, 7), 10);
      const idx = Math.min(5, Math.max(0, Math.floor((month - 1) / 2)));
      pairs[idx].amount += Math.abs(tx.amount);
    }
    return pairs;
  }

  // CUSTOM: partition [customStart..customEnd] into up to 5 buckets
  const startMs = Date.parse(customStart);
  const endMs = Date.parse(customEnd);
  if (!Number.isFinite(startMs) || !Number.isFinite(endMs) || startMs > endMs) {
    return [{ label: 'Rentang', amount: 0 }];
  }
  const dayCount = Math.max(1, Math.round((endMs - startMs) / 86_400_000) + 1);
  const bucketCount = Math.min(5, dayCount);
  const buckets: ChartBucket[] = Array.from({ length: bucketCount }).map((_, idx) => {
    const bStartMs = startMs + Math.floor((idx * dayCount) / bucketCount) * 86_400_000;
    const d = new Date(bStartMs);
    const dd = String(d.getUTCDate()).padStart(2, '0');
    const mm = String(d.getUTCMonth() + 1).padStart(2, '0');
    return {
      label: `${dd}/${mm}`,
      amount: 0,
      highlight: idx === bucketCount - 1,
    };
  });

  for (const tx of outflows) {
    const tMs = Date.parse(tx.dateIso);
    if (!Number.isFinite(tMs)) continue;
    const rel = Math.max(0, Math.min(dayCount - 1, Math.round((tMs - startMs) / 86_400_000)));
    const idx = Math.min(bucketCount - 1, Math.floor((rel * bucketCount) / dayCount));
    buckets[idx].amount += Math.abs(tx.amount);
  }
  return buckets;
}

interface NeoSpendingChartCardProps {
  transactions: Transaction[];
  childId: ChildId;
  title: string;
  badgeText: string;
  preset: TimeRangePreset;
  onPresetChange: (p: TimeRangePreset) => void;
  customStart: string;
  customEnd: string;
  onCustomStartChange: (v: string) => void;
  onCustomEndChange: (v: string) => void;
  onOpenAnalytics: () => void;
}

export const NeoSpendingChartCard: React.FC<NeoSpendingChartCardProps> = ({
  transactions,
  childId,
  title,
  badgeText,
  preset,
  onPresetChange,
  customStart,
  customEnd,
  onCustomStartChange,
  onCustomEndChange,
  onOpenAnalytics,
}) => {
  const filtered = filterOutflowsByRange(transactions, childId, preset, customStart, customEnd);
  const buckets = buildBarBuckets(filtered, preset, customStart, customEnd);
  const totalSpent = filtered.reduce((acc, tx) => acc + Math.abs(tx.amount), 0);
  const maxVal = Math.max(...buckets.map((b) => b.amount), 10_000);
  const invalidCustom = preset === 'CUSTOM' && (!customStart || !customEnd || customStart > customEnd);

  return (
    <NeoCard variant="surface" padding="16px" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', minWidth: 0 }}>
          <strong className="truncate" style={{ fontSize: '13.5px', fontWeight: 900 }}>
            {title}
          </strong>
          <NeoBadge color="mint">{badgeText}</NeoBadge>
        </div>
        <button
          type="button"
          onClick={onOpenAnalytics}
          className="neo-pressable neo-hit-44"
          style={{
            minHeight: '36px',
            padding: '4px 6px',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '4px',
            fontSize: '12px',
            fontWeight: 800,
            textDecoration: 'underline',
            flexShrink: 0,
          }}
        >
          <BarChart3 size={14} strokeWidth={2.75} />
          <span>Statistik</span>
          <ChevronRight size={14} strokeWidth={2.75} />
        </button>
      </div>

      <NeoQuickChips<TimeRangePreset>
        compact
        ariaLabel="Filter rentang waktu pengeluaran"
        options={TIME_RANGE_OPTIONS}
        selected={preset}
        onSelect={onPresetChange}
      />

      {preset === 'CUSTOM' && (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
          <label style={{ display: 'flex', flexDirection: 'column', gap: '4px', fontSize: '11.5px', fontWeight: 700 }}>
            <span>Dari tanggal</span>
            <input
              type="date"
              value={customStart}
              max={TODAY_ISO}
              onChange={(e) => onCustomStartChange(e.target.value)}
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
              onChange={(e) => onCustomEndChange(e.target.value)}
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

      {invalidCustom && (
        <div
          role="alert"
          style={{
            padding: '8px 12px',
            borderRadius: '10px',
            border: '2px solid #000',
            background: '#FFE4D9',
            fontSize: '11.5px',
            fontWeight: 800,
          }}
        >
          Tanggal mulai tidak boleh melebihi tanggal akhir.
        </div>
      )}

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '8px' }}>
        <span style={{ fontSize: '11.5px', fontWeight: 700, color: 'var(--neo-muted)' }}>
          Total pengeluaran ({filtered.length} transaksi)
        </span>
        <strong className="tabular-nums" style={{ fontSize: '14.5px', fontWeight: 900 }}>
          {formatRp(totalSpent)}
        </strong>
      </div>

      <div
        className="neo-chart"
        style={{ gridTemplateColumns: `repeat(${buckets.length}, 1fr)` }}
        role="img"
        aria-label={`Grafik ${title} ${badgeText}`}
      >
        {buckets.map((b) => {
          const valK = Math.round(b.amount / 1000);
          const barH = b.amount === 0 ? 8 : Math.max(14, Math.round((b.amount / maxVal) * 56));
          return (
            <div key={b.label} className="neo-chart-col">
              <span
                className="tabular-nums truncate"
                style={{
                  fontSize: '11px',
                  fontWeight: b.highlight ? 900 : 700,
                  color: 'var(--neo-ink)',
                  maxWidth: '100%',
                }}
              >
                {b.amount === 0 ? '0' : formatChartK(valK)}
              </span>
              <div
                className="neo-chart-bar"
                style={{
                  height: `${barH}px`,
                  background: b.amount === 0 ? 'var(--neo-grey)' : b.highlight ? 'var(--neo-lime)' : 'var(--neo-mint)',
                }}
              />
              <span className="truncate" style={{ fontSize: '11px', fontWeight: b.highlight ? 900 : 700, maxWidth: '100%' }}>
                {b.label}
              </span>
            </div>
          );
        })}
      </div>
    </NeoCard>
  );
};

export interface PieCategoryDatum {
  category: TxCategory;
  amount: number;
  count: number;
  color: string;
  pct: number;
}

export const PIE_CATEGORY_COLORS: Record<TxCategory, string> = {
  'Makan & Minum': '#49DBC8',
  Pendidikan: '#FFF172',
  Transfer: '#FD9FDD',
  Lainnya: '#AF96FB',
  'Uang Saku': '#BEFF6C',
};

export function summarizeCategories(outflows: Transaction[]): PieCategoryDatum[] {
  const cats: TxCategory[] = ['Makan & Minum', 'Pendidikan', 'Transfer', 'Lainnya'];
  const total = outflows.reduce((acc, t) => acc + Math.abs(t.amount), 0);
  return cats
    .map((cat) => {
      const items = outflows.filter((t) => t.category === cat);
      const amount = items.reduce((acc, t) => acc + Math.abs(t.amount), 0);
      return {
        category: cat,
        amount,
        count: items.length,
        color: PIE_CATEGORY_COLORS[cat],
        pct: total > 0 ? Math.round((amount / total) * 100) : 0,
      };
    })
    .filter((d) => d.amount > 0);
}

interface NeoPieChartProps {
  data: PieCategoryDatum[];
  total: number;
  selectedCategory?: TxCategory | null;
  onSelectCategory?: (cat: TxCategory | null) => void;
  size?: number;
}

function polarToCartesian(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return {
    x: cx + r * Math.cos(rad),
    y: cy + r * Math.sin(rad),
  };
}

function buildDonutPath(
  cx: number,
  cy: number,
  outerR: number,
  innerR: number,
  startDeg: number,
  endDeg: number
): string {
  const oStart = polarToCartesian(cx, cy, outerR, endDeg);
  const oEnd = polarToCartesian(cx, cy, outerR, startDeg);
  const iStart = polarToCartesian(cx, cy, innerR, endDeg);
  const iEnd = polarToCartesian(cx, cy, innerR, startDeg);
  const largeArc = endDeg - startDeg <= 180 ? '0' : '1';

  return [
    `M ${oStart.x.toFixed(2)} ${oStart.y.toFixed(2)}`,
    `A ${outerR} ${outerR} 0 ${largeArc} 0 ${oEnd.x.toFixed(2)} ${oEnd.y.toFixed(2)}`,
    `L ${iEnd.x.toFixed(2)} ${iEnd.y.toFixed(2)}`,
    `A ${innerR} ${innerR} 0 ${largeArc} 1 ${iStart.x.toFixed(2)} ${iStart.y.toFixed(2)}`,
    'Z',
  ].join(' ');
}

export const NeoPieChart: React.FC<NeoPieChartProps> = ({
  data,
  total,
  selectedCategory,
  onSelectCategory,
  size = 188,
}) => {
  const cx = size / 2;
  const cy = size / 2;
  const outerR = size * 0.44;
  const innerR = size * 0.24;

  let currentDeg = 0;

  return (
    <div style={{ display: 'grid', placeItems: 'center', position: 'relative' }}>
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        role="img"
        aria-label={`Diagram pie pengeluaran total ${formatRp(total)}`}
      >
        {total <= 0 || data.length === 0 ? (
          <>
            <circle
              cx={cx}
              cy={cy}
              r={outerR}
              fill="var(--neo-grey)"
              stroke="#000000"
              strokeWidth={2.5}
            />
            <circle
              cx={cx}
              cy={cy}
              r={innerR}
              fill="#FFFFFF"
              stroke="#000000"
              strokeWidth={2.5}
            />
          </>
        ) : data.length === 1 ? (
          <>
            <circle
              cx={cx}
              cy={cy}
              r={outerR}
              fill={data[0].color}
              stroke="#000000"
              strokeWidth={2.5}
              onClick={() =>
                onSelectCategory?.(selectedCategory === data[0].category ? null : data[0].category)
              }
              style={{ cursor: onSelectCategory ? 'pointer' : 'default' }}
            />
            <circle
              cx={cx}
              cy={cy}
              r={innerR}
              fill="#FFFFFF"
              stroke="#000000"
              strokeWidth={2.5}
            />
          </>
        ) : (
          <>
            {data.map((slice) => {
              const sweep = (slice.amount / total) * 360;
              const startDeg = currentDeg;
              const endDeg = currentDeg + sweep;
              currentDeg = endDeg;
              const isSelected = selectedCategory === slice.category;
              const dimmed = Boolean(selectedCategory && !isSelected);
              return (
                <path
                  key={slice.category}
                  d={buildDonutPath(cx, cy, isSelected ? outerR + 4 : outerR, innerR, startDeg, endDeg)}
                  fill={slice.color}
                  stroke="#000000"
                  strokeWidth={2.2}
                  strokeLinejoin="round"
                  opacity={dimmed ? 0.45 : 1}
                  onClick={() =>
                    onSelectCategory?.(isSelected ? null : slice.category)
                  }
                  style={{ cursor: onSelectCategory ? 'pointer' : 'default', transition: 'opacity 140ms ease' }}
                />
              );
            })}
          </>
        )}
      </svg>

      {/* Center Summary Inside Donut */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          pointerEvents: 'none',
          padding: '8px',
        }}
      >
        <span style={{ fontSize: '11px', fontWeight: 700, color: 'var(--neo-muted)' }}>Total</span>
        <strong className="tabular-nums" style={{ fontSize: '13.5px', fontWeight: 900 }}>
          {total > 0 ? formatRb(total) : 'Rp 0'}
        </strong>
      </div>
    </div>
  );
};
