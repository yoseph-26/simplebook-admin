/**
 * Clean miniature UI visuals for the core SimpleBooks capabilities.
 * Realistic Ethiopian shop figures kept consistent with the phone mockups.
 */

export function SalesVisual() {
  return (
    <div className="rounded-xl bg-[#F4F9F6] border border-[#E2ECE6] p-3.5 w-full max-w-[175px] shrink-0">
      <div className="flex items-center justify-between mb-2">
        <span className="text-[10px] font-semibold text-[#123D32]">Daily Sale</span>
        <span className="text-[10px] font-bold text-[#16A378] tabular-nums">+7,200</span>
      </div>
      <div className="space-y-1.5">
        <div className="h-2 w-full rounded bg-[#DDF5E9] overflow-hidden">
          <div className="h-full w-4/5 rounded bg-[#16A378]" />
        </div>
        <div className="h-2 w-full rounded bg-[#E8F0EC] overflow-hidden">
          <div className="h-full w-3/5 rounded bg-[#123D32]" />
        </div>
        <div className="flex items-center justify-between pt-1.5 border-t border-[#E2ECE6] text-[9px] text-[#5C6B66]">
          <span>Cooking Oil</span>
          <span className="font-semibold text-[#123D32]">Recorded</span>
        </div>
      </div>
    </div>
  );
}

export function ExpenseVisual() {
  return (
    <div className="rounded-xl bg-[#F4F9F6] border border-[#E2ECE6] p-3.5 w-full max-w-[175px] shrink-0">
      <div className="flex items-center justify-between mb-2">
        <span className="text-[10px] font-semibold text-[#123D32]">Outflow</span>
        <span className="text-[10px] font-bold text-[#182421] tabular-nums">-1,450</span>
      </div>
      <div className="space-y-1.5 text-[9px] text-[#5C6B66]">
        <div className="flex justify-between">
          <span>Utilities</span>
          <span className="tabular-nums font-medium text-[#182421]">950</span>
        </div>
        <div className="flex justify-between">
          <span>Transport</span>
          <span className="tabular-nums font-medium text-[#182421]">500</span>
        </div>
        <div className="flex justify-between pt-1.5 border-t border-dashed border-[#C7D7CF] font-semibold text-[#123D32]">
          <span>Total</span>
          <span className="tabular-nums">1,450 ETB</span>
        </div>
      </div>
    </div>
  );
}

export function InventoryVisual() {
  return (
    <div className="rounded-xl bg-[#F4F9F6] border border-[#E2ECE6] p-3.5 w-full max-w-[175px] shrink-0">
      <div className="flex items-center justify-between mb-2">
        <span className="text-[10px] font-semibold text-[#123D32]">Stock Alert</span>
        <span className="text-[9px] font-semibold text-[#B45309]">4 Low</span>
      </div>
      <div className="grid grid-cols-3 gap-1.5">
        {[
          { label: 'Active', val: '38', tone: 'text-[#16A378]' },
          { label: 'Low', val: '4', tone: 'text-[#B45309]' },
          { label: 'Out', val: '2', tone: 'text-[#B91C1C]' },
        ].map((item) => (
          <div
            key={item.label}
            className="rounded-lg bg-white border border-[#DCE6E1] py-2 text-center"
          >
            <p className="text-[7.5px] font-medium text-[#77847F]">{item.label}</p>
            <p className={`text-[12px] font-bold tabular-nums ${item.tone}`}>{item.val}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function DebtVisual() {
  return (
    <div className="rounded-xl bg-[#F4F9F6] border border-[#E2ECE6] p-3.5 w-full max-w-[175px] shrink-0">
      <div className="flex items-center justify-between mb-2">
        <span className="text-[10px] font-semibold text-[#123D32]">Credit Log</span>
        <span className="text-[9px] font-semibold text-[#16A378]">Tracked</span>
      </div>
      <div className="space-y-1.5">
        {[
          { name: 'Customer A', amount: '2,400' },
          { name: 'Customer B', amount: '1,800' },
        ].map((c) => (
          <div
            key={c.name}
            className="flex items-center justify-between rounded-lg bg-white border border-[#DCE6E1] px-2 py-1.5"
          >
            <span className="text-[9px] font-medium text-[#182421]">{c.name}</span>
            <span className="text-[9px] font-bold text-[#123D32] tabular-nums">{c.amount}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ReportVisual() {
  return (
    <div className="rounded-xl bg-[#F4F9F6] border border-[#E2ECE6] p-3.5 w-full max-w-[175px] shrink-0">
      <div className="flex items-center justify-between mb-2">
        <span className="text-[10px] font-semibold text-[#123D32]">P&L / Cash</span>
        <span className="text-[9px] font-semibold text-[#16A378]">Monthly</span>
      </div>
      <div className="flex h-12 items-end justify-between gap-1.5 pt-1">
        {[40, 56, 48, 72, 66, 92].map((h, i) => (
          <div
            key={i}
            className={`flex-1 rounded-t-[3px] ${i >= 4 ? 'bg-[#16A378]' : 'bg-[#123D32]/25'}`}
            style={{ height: `${h}%` }}
          />
        ))}
      </div>
    </div>
  );
}

export function AiVisual() {
  return (
    <div className="rounded-xl bg-[#0D211B] border border-[#1E4438] p-3.5 w-full max-w-[175px] shrink-0 text-white">
      <div className="flex items-center justify-between mb-2">
        <span className="text-[9.5px] font-semibold text-[#6AE5B6]">AI Advisor</span>
        <span className="text-[8px] text-white/60">አማርኛ / EN</span>
      </div>
      <div className="rounded-lg bg-white/8 px-2 py-1.5 text-[8.5px] leading-snug text-white/90">
        “4 items are low on stock this week.”
      </div>
    </div>
  );
}
