import {
  ArrowDownLeft,
  ArrowUpRight,
  BarChart3,
  Bell,
  BookOpen,
  Bot,
  Box,
  ChevronRight,
  CloudCheck,
  CreditCard,
  Filter,
  History,
  Home,
  Landmark,
  Mic,
  Package,
  Plus,
  ReceiptText,
  Search,
  Send,
  ShoppingCart,
  SlidersHorizontal,
  Sparkles,
  Store,
  TrendingUp,
  UserPlus,
  Wallet,
  Zap,
} from 'lucide-react';
import type { AppScreenId } from '../config/siteConfig';

interface PhoneFrameProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * Sleek dark-bezel Android frame designed to showcase the cleaned-up
 * SimpleBooks dark-mode interface faithfully.
 */
export function AndroidFrame({ children, className = '' }: PhoneFrameProps) {
  return (
    <div
      className={`relative mx-auto rounded-[2.6rem] bg-[#0B110F] p-[8px] shadow-[0_32px_75px_-20px_rgba(6,22,17,0.52)] ring-1 ring-white/15 ${className}`}
    >
      {/* Subtle side hardware keys */}
      <div className="pointer-events-none absolute -right-[2px] top-24 h-11 w-[2.5px] rounded-r-full bg-[#24332E]" />
      <div className="pointer-events-none absolute -right-[2px] top-40 h-14 w-[2.5px] rounded-r-full bg-[#24332E]" />

      <div className="relative flex h-full w-full flex-col overflow-hidden rounded-[2.08rem] bg-[#081511] text-white">
        {/* Clean status bar without personal notification clutter */}
        <div className="flex items-center justify-between bg-[#081511] px-5 pt-2.5 pb-1.5 text-[9.5px] font-semibold text-white/80 tabular-nums shrink-0">
          <span>9:41</span>
          <div className="h-2.5 w-2.5 rounded-full bg-[#040807] ring-1 ring-white/10" aria-hidden="true" />
          <div className="flex items-center gap-1" aria-hidden="true">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-white/80" />
            <span className="inline-block h-2 w-3.5 rounded-[2px] border border-white/75">
              <span className="block h-full w-4/5 bg-white/85" />
            </span>
          </div>
        </div>

        <div className="flex flex-1 flex-col overflow-hidden">{children}</div>

        {/* Bottom Android gesture pill */}
        <div className="flex justify-center bg-[#091813] py-1.5 shrink-0">
          <span className="h-[3px] w-20 rounded-full bg-white/25" aria-hidden="true" />
        </div>
      </div>
    </div>
  );
}

type BottomTab = 'overview' | 'activity' | 'stock' | 'ai';

function SimpleBooksBottomNav({ active }: { active: BottomTab }) {
  return (
    <div className="mt-auto grid grid-cols-5 items-end border-t border-white/8 bg-[#091813] px-1 pt-1.5 pb-1 shrink-0">
      <NavItem active={active === 'overview'} label="Overview" Icon={Home} />
      <NavItem active={active === 'activity'} label="Activity" Icon={ReceiptText} />
      <div className="flex flex-col items-center -mt-3">
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#167C59] text-white shadow-[0_6px_14px_-4px_rgba(22,163,120,0.65)] ring-2 ring-[#091813]">
          <Plus className="h-4.5 w-4.5" strokeWidth={2.5} />
        </span>
        <span className="mt-0.5 text-[7.5px] font-semibold text-[#5CD3A4]">Create</span>
      </div>
      <NavItem active={active === 'stock'} label="Stock" Icon={Box} />
      <NavItem active={active === 'ai'} label="AI Assistant" Icon={Bot} />
    </div>
  );
}

function NavItem({
  active,
  label,
  Icon,
}: {
  active: boolean;
  label: string;
  Icon: typeof Home;
}) {
  return (
    <div
      className={`flex flex-col items-center gap-0.5 pb-0.5 text-[7.5px] font-medium whitespace-nowrap ${
        active ? 'text-[#43D69E]' : 'text-white/45'
      }`}
    >
      <Icon className="h-3.5 w-3.5" strokeWidth={active ? 2.3 : 1.7} />
      <span>{label}</span>
    </div>
  );
}

function OverviewScreen() {
  return (
    <div className="flex h-full flex-col bg-[#081511]">
      {/* App Header matching screenshot */}
      <div className="flex items-center justify-between px-3.5 pt-1.5 pb-2">
        <div className="flex items-center gap-1.5">
          <span className="flex h-6 w-6 items-center justify-center rounded-md bg-white text-[#123D32]">
            <BookOpen className="h-3.5 w-3.5 text-[#16A378]" />
          </span>
          <span className="font-[family-name:var(--font-display)] text-[12px] font-extrabold tracking-tight">
            Simple<span className="text-[#43D69E]">Books</span>
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="flex h-6 w-6 items-center justify-center rounded-full border border-white/15 text-white/75">
            <Bell className="h-3 w-3" />
          </span>
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#16A378] text-[8.5px] font-bold text-white">
            SM
          </span>
        </div>
      </div>

      {/* Shop selector + Synced status */}
      <div className="flex items-center justify-between gap-2 px-3.5 pb-2.5">
        <div className="flex items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.04] px-2.5 py-1 text-[8.5px] text-white/90 min-w-0">
          <Store className="h-2.5 w-2.5 shrink-0 text-[#43D69E]" />
          <span className="truncate font-semibold">Selam Mart</span>
          <span className="text-white/40">·</span>
          <span className="truncate text-white/60">Addis Ababa</span>
        </div>
        <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[#16A378]/40 bg-[#16A378]/12 px-2 py-0.5 text-[8px] font-semibold text-[#6AE5B6]">
          <CloudCheck className="h-2.5 w-2.5" />
          <span>Synced</span>
        </span>
      </div>

      <div className="flex-1 space-y-2.5 px-3.5 overflow-hidden">
        {/* Net Profit Hero Card */}
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#1C6B4E] via-[#13543C] to-[#0D3B2A] p-3 border border-[#2FA97A]/30">
          <div className="flex items-center justify-between">
            <span className="text-[8.5px] font-medium text-[#CBEFE0]">Net Profit (This Month)</span>
            <span className="inline-flex items-center gap-1 rounded-full bg-white/12 px-2 py-0.5 text-[7.5px] font-semibold text-white">
              <BarChart3 className="h-2.5 w-2.5" />
              Reports
            </span>
          </div>
          <p className="mt-1 font-[family-name:var(--font-display)] text-[19px] font-extrabold tracking-tight text-white tabular-nums">
            ETB 48,750.00
          </p>
          <div className="mt-1.5 flex items-end justify-between gap-2">
            <span className="inline-flex items-center gap-1 rounded-full bg-[#0C3526]/75 px-2 py-0.5 text-[8px] font-semibold text-[#8DF0C6] tabular-nums">
              <ArrowUpRight className="h-2.5 w-2.5" />
              Gross Profit: ETB 72,400
            </span>
            <svg viewBox="0 0 68 28" className="h-7 w-16 shrink-0" aria-hidden="true">
              <path
                d="M2 24 C18 22, 26 16, 40 12 C50 9, 58 6, 65 4"
                fill="none"
                stroke="#4CE8A9"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
              <circle cx="65" cy="4" r="2.6" fill="#A6F7D5" />
            </svg>
          </div>
        </div>

        {/* Cash & Bank balance pair */}
        <div className="grid grid-cols-2 gap-2">
          <div className="rounded-xl border border-white/10 bg-white/[0.04] p-2.5">
            <div className="flex items-center gap-1.5">
              <span className="flex h-5 w-5 items-center justify-center rounded-md bg-[#16A378]/20 text-[#58DFA9]">
                <Wallet className="h-2.5 w-2.5" />
              </span>
              <span className="text-[7.5px] text-white/60">Cash Balance</span>
            </div>
            <p className="mt-1.5 font-[family-name:var(--font-display)] text-[11px] font-bold text-white tabular-nums">
              ETB 32,450.00
            </p>
          </div>
          <div className="rounded-xl border border-white/10 bg-white/[0.04] p-2.5">
            <div className="flex items-center gap-1.5">
              <span className="flex h-5 w-5 items-center justify-center rounded-md bg-[#16A378]/20 text-[#58DFA9]">
                <Landmark className="h-2.5 w-2.5" />
              </span>
              <span className="text-[7.5px] text-white/60">Bank Balance</span>
            </div>
            <p className="mt-1.5 font-[family-name:var(--font-display)] text-[11px] font-bold text-white tabular-nums">
              ETB 118,200.00
            </p>
          </div>
        </div>

        {/* Time filter tabs */}
        <div className="grid grid-cols-4 gap-1 text-[7.5px] font-semibold">
          {['Today', 'Yesterday', 'This Week', 'This Month'].map((tab) => (
            <span
              key={tab}
              className={`rounded-full py-1 text-center whitespace-nowrap ${
                tab === 'This Month'
                  ? 'bg-[#176E4E] text-white'
                  : 'border border-white/10 bg-white/[0.03] text-white/65'
              }`}
            >
              {tab}
            </span>
          ))}
        </div>

        {/* Financial Performance chart */}
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-2.5">
          <div className="flex items-center justify-between">
            <span className="text-[9.5px] font-bold text-white">Financial Performance</span>
            <span className="text-[8px] font-semibold text-[#43D69E]">See Details →</span>
          </div>
          <div className="mt-1 flex items-center gap-3 text-[7.5px] text-white/65">
            <span className="inline-flex items-center gap-1">
              <span className="h-1.5 w-1.5 rounded-full bg-[#2ED48F]" />
              Sales
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="h-1.5 w-1.5 rounded-full bg-[#E06A6A]" />
              Expenses
            </span>
          </div>
          <div className="mt-2.5 flex h-[62px] items-end justify-between gap-1.5 px-1">
            {[
              { day: 'Mon', s: 58, e: 26 },
              { day: 'Tue', s: 72, e: 34 },
              { day: 'Wed', s: 64, e: 29 },
              { day: 'Thu', s: 82, e: 40 },
              { day: 'Fri', s: 94, e: 46 },
              { day: 'Sat', s: 100, e: 42 },
              { day: 'Sun', s: 52, e: 20 },
            ].map((bar) => (
              <div key={bar.day} className="flex flex-1 flex-col items-center gap-1">
                <div className="flex h-[48px] w-full items-end justify-center gap-[2px]">
                  <span
                    className="w-[42%] rounded-t-[2px] bg-[#2ED48F]"
                    style={{ height: `${bar.s}%` }}
                  />
                  <span
                    className="w-[42%] rounded-t-[2px] bg-[#E06A6A]/85"
                    style={{ height: `${bar.e}%` }}
                  />
                </div>
                <span className="text-[7px] text-white/45">{bar.day}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <SimpleBooksBottomNav active="overview" />
    </div>
  );
}

function TransactionsScreen() {
  return (
    <div className="flex h-full flex-col bg-[#081511]">
      <div className="flex items-center justify-between px-3.5 pt-2 pb-2">
        <div className="flex items-center gap-2">
          <span className="font-[family-name:var(--font-display)] text-[14px] font-bold">
            Transactions
          </span>
          <span className="flex h-4.5 min-w-[18px] items-center justify-center rounded-full bg-[#16A378]/25 px-1 text-[8px] font-bold text-[#6AE5B6] tabular-nums">
            18
          </span>
        </div>
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#176E4E] text-white">
          <SlidersHorizontal className="h-3.5 w-3.5" />
        </span>
      </div>

      <div className="flex-1 space-y-2.5 px-3.5 overflow-hidden">
        {/* Search */}
        <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-2.5 py-2 text-[9px] text-white/45">
          <Search className="h-3 w-3 shrink-0" />
          <span>Search transactions...</span>
        </div>

        {/* Category chips */}
        <div className="flex items-center gap-1 overflow-hidden">
          {['All', 'Sales', 'Purchases', 'Expenses', 'Credit'].map((chip) => (
            <span
              key={chip}
              className={`rounded-full px-2 py-1 text-[7.5px] font-semibold whitespace-nowrap ${
                chip === 'All'
                  ? 'bg-[#176E4E] text-white'
                  : 'border border-white/10 bg-white/[0.03] text-white/65'
              }`}
            >
              {chip}
            </span>
          ))}
        </div>

        {/* Quick add row */}
        <div className="grid grid-cols-3 gap-1.5 text-[8px] font-semibold">
          <span className="rounded-lg bg-[#176E4E] py-1.5 text-center text-white">+ Sale</span>
          <span className="rounded-lg border border-white/12 bg-white/[0.04] py-1.5 text-center text-white/85">
            + Purchase
          </span>
          <span className="rounded-lg border border-white/12 bg-white/[0.04] py-1.5 text-center text-white/85">
            + Expense
          </span>
        </div>

        {/* Realistic cleaned-up Ethiopian shop transactions */}
        <div className="space-y-1.5">
          {[
            {
              title: 'Sale: Cooking Oil (5L)',
              meta: 'Today 14:20 · SL-104',
              amount: '+ETB 7,200.00',
              tag: 'Sale',
              positive: true,
            },
            {
              title: 'Sale: Teff Flour (25kg)',
              meta: 'Today 12:05 · SL-103',
              amount: '+ETB 5,600.00',
              tag: 'Sale',
              positive: true,
            },
            {
              title: 'Purchase: Bottled Water',
              meta: 'Today 09:40 · PR-042',
              amount: '-ETB 4,800.00',
              tag: 'Purchase',
              positive: false,
            },
            {
              title: 'Expense: Shop Utilities',
              meta: 'Yesterday · EX-019',
              amount: '-ETB 1,450.00',
              tag: 'Expense',
              positive: false,
            },
          ].map((tx) => (
            <div
              key={tx.title}
              className="flex items-center justify-between gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-2.5 py-2"
            >
              <div className="flex items-center gap-2 min-w-0">
                <span
                  className={`flex h-6.5 w-6.5 shrink-0 items-center justify-center rounded-full ${
                    tx.positive
                      ? 'bg-[#16A378]/20 text-[#4CE8A9]'
                      : 'bg-[#C94B4B]/20 text-[#F28787]'
                  }`}
                >
                  {tx.positive ? (
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  ) : (
                    <ArrowDownLeft className="h-3.5 w-3.5" />
                  )}
                </span>
                <div className="min-w-0">
                  <p className="truncate text-[9px] font-semibold text-white">{tx.title}</p>
                  <p className="truncate text-[7.5px] text-white/45">{tx.meta}</p>
                </div>
              </div>
              <div className="text-right shrink-0">
                <p
                  className={`text-[8.5px] font-bold tabular-nums ${
                    tx.positive ? 'text-[#4CE8A9]' : 'text-[#F28787]'
                  }`}
                >
                  {tx.amount}
                </p>
                <p className="text-[7px] text-white/45">{tx.tag}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom summary card */}
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-2 space-y-2">
          <div className="grid grid-cols-2 gap-1.5">
            <div className="rounded-xl bg-[#123A2B] p-2">
              <p className="text-[7px] text-white/65">Total Sales</p>
              <p className="mt-0.5 text-[10px] font-bold text-[#4CE8A9] tabular-nums">
                ETB 184,500
              </p>
            </div>
            <div className="rounded-xl bg-[#3A1C1C] p-2">
              <p className="text-[7px] text-white/65">Total Outflows</p>
              <p className="mt-0.5 text-[10px] font-bold text-[#F28787] tabular-nums">
                ETB 112,100
              </p>
            </div>
          </div>
          <div className="rounded-xl bg-[#27C97D] py-1.5 text-center text-[9px] font-bold text-[#082217]">
            View Reports →
          </div>
        </div>
      </div>

      <SimpleBooksBottomNav active="activity" />
    </div>
  );
}

function QuickActionsScreen() {
  return (
    <div className="relative flex h-full flex-col bg-[#07120E]">
      {/* Dimmed Transactions background matching real screenshot */}
      <div className="px-3.5 pt-2 opacity-40 space-y-2">
        <div className="flex items-center justify-between">
          <span className="font-[family-name:var(--font-display)] text-[13px] font-bold">
            Transactions
          </span>
          <Filter className="h-3.5 w-3.5" />
        </div>
        <div className="rounded-xl border border-white/10 bg-white/[0.05] px-2.5 py-2 text-[8.5px] text-white/50">
          Search transactions...
        </div>
        <div className="flex gap-1.5">
          <span className="rounded-full bg-[#176E4E] px-2.5 py-1 text-[7.5px]">All</span>
          <span className="rounded-full bg-white/10 px-2.5 py-1 text-[7.5px]">Sales</span>
          <span className="rounded-full bg-white/10 px-2.5 py-1 text-[7.5px]">Purchases</span>
        </div>
      </div>

      {/* Bottom Sheet Overlay */}
      <div className="mt-auto rounded-t-[1.75rem] border-t border-white/12 bg-[#0B1C16] px-3.5 pt-2.5 pb-3 shadow-[0_-16px_40px_rgba(0,0,0,0.45)]">
        <div className="mx-auto mb-3 h-1 w-9 rounded-full bg-white/25" />

        <div className="flex items-center gap-2 mb-3">
          <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-[#16A378]/20 text-[#4CE8A9]">
            <Zap className="h-3.5 w-3.5" />
          </span>
          <span className="font-[family-name:var(--font-display)] text-[13px] font-bold">
            Quick Actions
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2">
          {[
            { label: 'Add Sale', Icon: ReceiptText, tint: 'bg-[#16A378]/20 text-[#4CE8A9]' },
            { label: 'Add Purchase', Icon: ShoppingCart, tint: 'bg-[#16A378]/20 text-[#4CE8A9]' },
            { label: 'Add Expense', Icon: Wallet, tint: 'bg-[#B45309]/25 text-[#FBBF24]' },
            { label: 'Add Product', Icon: Box, tint: 'bg-[#0E7490]/25 text-[#67E8F9]' },
          ].map(({ label, Icon, tint }) => (
            <div
              key={label}
              className="rounded-xl border border-white/10 bg-white/[0.04] p-3 space-y-2.5"
            >
              <span className={`flex h-7 w-7 items-center justify-center rounded-lg ${tint}`}>
                <Icon className="h-3.5 w-3.5" />
              </span>
              <p className="text-[9.5px] font-semibold text-white">{label}</p>
            </div>
          ))}
        </div>

        <div className="mt-2.5 space-y-1.5">
          {[
            { label: 'Customer Payment', Icon: UserPlus },
            { label: 'Supplier Payment', Icon: CreditCard },
          ].map(({ label, Icon }) => (
            <div
              key={label}
              className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2.5"
            >
              <div className="flex items-center gap-2.5">
                <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-[#16A378]/20 text-[#4CE8A9]">
                  <Icon className="h-3.5 w-3.5" />
                </span>
                <span className="text-[9.5px] font-semibold text-white">{label}</span>
              </div>
              <ChevronRight className="h-3.5 w-3.5 text-white/45" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function InventoryScreen() {
  return (
    <div className="flex h-full flex-col bg-[#081511]">
      <div className="flex items-center justify-between px-3.5 pt-2 pb-2">
        <div className="flex items-center gap-1.5">
          <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#16A378]/20 text-[#4CE8A9]">
            <Package className="h-3.5 w-3.5" />
          </span>
          <span className="font-[family-name:var(--font-display)] text-[14px] font-bold">
            Inventory
          </span>
        </div>
        <span className="rounded-full bg-[#176E4E] px-2.5 py-1 text-[8px] font-bold text-white">
          + Add Product
        </span>
      </div>

      <div className="flex-1 space-y-2.5 px-3.5 overflow-hidden">
        {/* Valuation Card */}
        <div className="rounded-2xl bg-gradient-to-br from-[#1C6B4E] via-[#13543C] to-[#0D3B2A] p-3 border border-[#2FA97A]/30">
          <p className="text-[8px] text-[#CBEFE0]">Inventory Valuation</p>
          <p className="mt-0.5 font-[family-name:var(--font-display)] text-[17px] font-extrabold text-white tabular-nums">
            ETB 284,650.00
          </p>
          <div className="mt-2 grid grid-cols-3 gap-1 text-[7.5px] font-semibold">
            <span className="rounded-full bg-white/12 py-0.5 text-center text-[#8DF0C6] tabular-nums">
              38 Active
            </span>
            <span className="rounded-full bg-white/12 py-0.5 text-center text-[#FCD34D] tabular-nums">
              4 Low
            </span>
            <span className="rounded-full bg-white/12 py-0.5 text-center text-[#FCA5A5] tabular-nums">
              2 Out
            </span>
          </div>
        </div>

        {/* Stock Health Donut */}
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-2.5">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[9.5px] font-bold text-white">Stock Health</span>
            <span className="text-[7.5px] font-semibold text-[#43D69E]">View Details →</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="relative h-14 w-14 shrink-0">
              <svg viewBox="0 0 40 40" className="h-full w-full -rotate-90" aria-hidden="true">
                <circle cx="20" cy="20" r="15" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="5" />
                <circle
                  cx="20"
                  cy="20"
                  r="15"
                  fill="none"
                  stroke="#2ED48F"
                  strokeWidth="5"
                  strokeDasharray="81 94"
                  strokeLinecap="round"
                />
                <circle
                  cx="20"
                  cy="20"
                  r="15"
                  fill="none"
                  stroke="#FBBF24"
                  strokeWidth="5"
                  strokeDasharray="9 94"
                  strokeDashoffset="-82"
                />
              </svg>
              <span className="absolute inset-0 flex items-center justify-center text-[9.5px] font-extrabold text-white tabular-nums">
                86%
              </span>
            </div>
            <div className="flex-1 space-y-1 text-[8px]">
              <div className="flex justify-between">
                <span className="text-white/75">In Stock</span>
                <span className="font-bold text-[#4CE8A9] tabular-nums">86%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/75">Low Stock</span>
                <span className="font-bold text-[#FCD34D] tabular-nums">9%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/75">Out of Stock</span>
                <span className="font-bold text-[#FCA5A5] tabular-nums">5%</span>
              </div>
            </div>
          </div>
        </div>

        {/* Auto Stock & Sales Insights */}
        <div className="rounded-xl border border-white/10 bg-white/[0.03] p-2.5">
          <div className="flex items-center gap-1.5 mb-2">
            <TrendingUp className="h-3 w-3 text-[#43D69E]" />
            <span className="text-[8.5px] font-bold text-white">Auto Stock & Sales Insights</span>
          </div>
          <div className="grid grid-cols-3 gap-1 text-[7.5px] font-bold tabular-nums">
            <span className="rounded-full bg-[#16A378]/25 py-1 text-center text-[#6AE5B6]">
              Winning: 12
            </span>
            <span className="rounded-full bg-[#C94B4B]/25 py-1 text-center text-[#FCA5A5]">
              Losing: 3
            </span>
            <span className="rounded-full bg-[#B45309]/25 py-1 text-center text-[#FCD34D]">
              Low Mgn: 5
            </span>
          </div>
        </div>

        {/* Products preview */}
        <div className="space-y-1.5">
          {[
            { name: 'Cooking Oil (5L)', cat: 'Grains & Staples · 28 pcs', state: 'In Stock', ok: true },
            { name: 'Sugar (1kg Pack)', cat: 'Dry Goods · 4 pcs', state: 'Low Stock', ok: false },
          ].map((p) => (
            <div
              key={p.name}
              className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.04] px-2.5 py-2"
            >
              <div className="min-w-0">
                <p className="truncate text-[9px] font-semibold text-white">{p.name}</p>
                <p className="truncate text-[7.5px] text-white/45">{p.cat}</p>
              </div>
              <span
                className={`shrink-0 rounded-full px-2 py-0.5 text-[7px] font-semibold ${
                  p.ok
                    ? 'bg-[#16A378]/20 text-[#6AE5B6]'
                    : 'bg-[#B45309]/25 text-[#FCD34D]'
                }`}
              >
                {p.state}
              </span>
            </div>
          ))}
        </div>
      </div>

      <SimpleBooksBottomNav active="stock" />
    </div>
  );
}

function AiAssistantScreen() {
  return (
    <div className="flex h-full flex-col bg-[#081511]">
      <div className="flex items-center justify-between px-3.5 pt-2 pb-2">
        <div className="flex items-center gap-1.5">
          <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#16A378]/20 text-[#4CE8A9]">
            <Sparkles className="h-3.5 w-3.5" />
          </span>
          <span className="font-[family-name:var(--font-display)] text-[13px] font-bold">
            AI Assistant
          </span>
        </div>
        <span className="flex h-6 w-6 items-center justify-center rounded-full border border-white/12 text-white/65">
          <History className="h-3 w-3" />
        </span>
      </div>

      <div className="flex-1 flex flex-col px-3.5 space-y-2.5 overflow-hidden">
        {/* Text Chat / Voice Live switch */}
        <div className="grid grid-cols-2 rounded-full border border-white/12 bg-white/[0.03] p-0.5 text-[8.5px] font-semibold">
          <span className="rounded-full bg-[#176E4E] py-1 text-center text-white">Text Chat</span>
          <span className="py-1 text-center text-white/65 inline-flex items-center justify-center gap-1">
            <Mic className="h-2.5 w-2.5" />
            Voice Live
          </span>
        </div>

        {/* Mode pills */}
        <div className="grid grid-cols-3 gap-1 text-[7.5px] font-semibold">
          <span className="rounded-full bg-[#176E4E] py-1 text-center text-white whitespace-nowrap">
            General Advisor
          </span>
          <span className="rounded-full border border-white/10 bg-white/[0.03] py-1 text-center text-white/65 whitespace-nowrap">
            Quick Check
          </span>
          <span className="rounded-full border border-white/10 bg-white/[0.03] py-1 text-center text-white/65 whitespace-nowrap">
            Deep Analyst
          </span>
        </div>

        {/* Friendly SimpleBooks bot emblem */}
        <div className="relative flex flex-col items-center justify-center py-3">
          <div
            className="absolute h-20 w-20 rounded-full bg-[#16A378]/25 blur-xl"
            aria-hidden="true"
          />
          <svg viewBox="0 0 80 76" className="relative h-16 w-16" aria-hidden="true">
            <line x1="40" y1="6" x2="40" y2="16" stroke="#4CE8A9" strokeWidth="3" strokeLinecap="round" />
            <circle cx="40" cy="6" r="4" fill="#4CE8A9" />
            <rect x="16" y="16" width="48" height="34" rx="12" fill="#FFFFFF" />
            <rect x="22" y="22" width="36" height="22" rx="7" fill="#0E3B2B" />
            <path d="M29 33 Q33 28 37 33" fill="none" stroke="#4CE8A9" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M43 33 Q47 28 51 33" fill="none" stroke="#4CE8A9" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M35 38 Q40 42 45 38" fill="none" stroke="#4CE8A9" strokeWidth="2" strokeLinecap="round" />
            <rect x="24" y="54" width="32" height="16" rx="8" fill="#FFFFFF" />
          </svg>

          <div className="mt-2.5 w-full rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2 text-center">
            <p className="font-[family-name:var(--font-display)] text-[11px] font-bold text-white">
              Hello, Selam Mart!
            </p>
            <p className="text-[8px] text-white/60">How can I help you today? · በአማርኛ ይጠይቁ</p>
          </div>
        </div>

        {/* Suggested prompts from real screenshot */}
        <div className="space-y-1.5">
          {[
            'How much profit did my business make?',
            'Which items are low or out of stock?',
            'How much do customers owe me right now?',
          ].map((prompt) => (
            <div
              key={prompt}
              className="flex items-center justify-between gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-2.5 py-2 text-[8px] text-white/85"
            >
              <span className="truncate">{prompt}</span>
              <ChevronRight className="h-3 w-3 shrink-0 text-white/45" />
            </div>
          ))}
        </div>

        {/* Input bar */}
        <div className="mt-auto flex items-center gap-1.5 pb-1">
          <div className="flex flex-1 items-center justify-between rounded-full border border-white/12 bg-white/[0.04] px-3 py-1.5 text-[8px] text-white/45">
            <span>Ask SimpleBooks AI...</span>
            <span className="rounded-full bg-[#16A378]/18 px-1.5 py-0.5 text-[7px] font-semibold text-[#6AE5B6]">
              Voice
            </span>
          </div>
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#176E4E] text-white">
            <Send className="h-3 w-3" />
          </span>
        </div>
      </div>

      <SimpleBooksBottomNav active="ai" />
    </div>
  );
}

export function AppScreenPreview({ screenId }: { screenId: AppScreenId }) {
  switch (screenId) {
    case 'transactions':
      return <TransactionsScreen />;
    case 'quick-actions':
      return <QuickActionsScreen />;
    case 'inventory':
      return <InventoryScreen />;
    case 'ai-assistant':
      return <AiAssistantScreen />;
    case 'overview':
    default:
      return <OverviewScreen />;
  }
}
