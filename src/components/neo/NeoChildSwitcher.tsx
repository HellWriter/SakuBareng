import React from 'react';
import { ChildId, ChildProfile } from '../../types/sakubareng';

interface NeoChildSwitcherProps {
  childrenMap: Record<ChildId, ChildProfile>;
  selectedChildId: ChildId;
  onSelect: (id: ChildId) => void;
}

export const NeoChildSwitcher: React.FC<NeoChildSwitcherProps> = ({
  childrenMap,
  selectedChildId,
  onSelect,
}) => {
  const isNayla = selectedChildId === 'nayla';

  return (
    <div
      className="neo-rect-switcher"
      role="group"
      aria-label="Pilih akun anak"
    >
      <div
        aria-hidden="true"
        className="neo-rect-switcher__thumb"
        style={{
          transform: isNayla ? 'translateX(100%)' : 'translateX(0%)',
        }}
      >
        <div
          className="neo-rect-switcher__grad neo-rect-switcher__grad--raka"
          style={{ opacity: isNayla ? 0 : 1 }}
        />
        <div
          className="neo-rect-switcher__grad neo-rect-switcher__grad--nayla"
          style={{ opacity: isNayla ? 1 : 0 }}
        />
      </div>

      {(['raka', 'nayla'] as ChildId[]).map((cid) => {
        const c = childrenMap[cid];
        const active = cid === selectedChildId;
        return (
          <button
            key={cid}
            type="button"
            aria-pressed={active}
            onClick={() => onSelect(cid)}
            className="neo-rect-switcher__btn"
          >
            <span style={{ fontSize: '13px', fontWeight: 900, lineHeight: 1.15 }}>
              {c.name}
            </span>
            <span style={{ fontSize: '11px', fontWeight: active ? 800 : 600, lineHeight: 1.2 }}>
              {c.level}
            </span>
          </button>
        );
      })}
    </div>
  );
};
