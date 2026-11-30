import {
  Wallet,
  ArrowDownLeft,
  ArrowUpRight,
  Bell,
  LayoutDashboard,
  ArrowLeftRight,
  ChartPie,
  Target,
} from 'lucide-react'

export default function FinancePreview() {
  return (
    <div className="finance-preview">

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Wallet size={22} className="text-accent" />
          <span className="font-bold tracking-tight">
            KHARCHIQ
          </span>
        </div>
        <Bell size={18} className="text-muted" />
      </div>

      <div className="finance-panel mt-5">
        <p className="mono text-xs text-muted">
          TOTAL BALANCE
        </p>
        <h3 className="mt-2 text-3xl font-bold text-accent">
          ₹48,250.00
        </h3>
        <p className="mt-2 text-xs text-muted">
          Your money. Your control.
        </p>
      </div>

      <div className="mt-3 grid grid-cols-2 gap-3">
        <div className="finance-panel">
          <ArrowDownLeft size={20} className="text-accent" />
          <p className="mt-2 text-xs text-muted">Income</p>
          <p className="mt-1 text-xl font-bold">₹65,000</p>
        </div>

        <div className="finance-panel">
          <ArrowUpRight size={20} className="text-red-400" />
          <p className="mt-2 text-xs text-muted">Expenses</p>
          <p className="mt-1 text-xl font-bold">₹16,750</p>
        </div>
      </div>

      <div className="finance-panel mt-3">
        <p className="text-sm font-semibold">Cash flow</p>

        <svg
          viewBox="0 0 320 125"
          className="mt-4 w-full"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="finance-gradient"
              x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#c6f85a"
                stopOpacity="0.25" />
              <stop offset="100%" stopColor="#c6f85a"
                stopOpacity="0" />
            </linearGradient>
          </defs>

          {[25, 55, 85, 115].map(y => (
            <line key={y}
              x1="0" x2="320" y1={y} y2={y}
              stroke="#27272a" strokeDasharray="4 4"
            />
          ))}

          <path
            d="M0 100 Q20 95 40 80 T80 85 T120 50 T160 65 T200 30 T240 42 T280 15 T320 5 L320 125 L0 125 Z"
            fill="url(#finance-gradient)"
          />

          <path
            className="finance-chart-line"
            d="M0 100 Q20 95 40 80 T80 85 T120 50 T160 65 T200 30 T240 42 T280 15 T320 5"
            stroke="#c6f85a"
            strokeWidth="2.5"
            strokeLinecap="round"
            fill="none"
            pathLength="1"
          />
        </svg>

        <div className="mono flex justify-between text-[10px] text-muted">
          {['Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov'].map(month => (
            <span key={month}>{month}</span>
          ))}
        </div>
      </div>

      <div className="finance-panel mt-3">
        <p className="mb-4 text-sm font-semibold">
          Monthly budget
        </p>

        {[
          { name: 'Shopping', value: 65 },
          { name: 'Food & Dining', value: 42 },
        ].map(item => (
          <div key={item.name} className="mb-4 last:mb-0">
            <div className="mb-2 flex justify-between text-xs text-muted">
              <span>{item.name}</span>
              <span>{item.value}%</span>
            </div>

            <div className="h-1.5 overflow-hidden rounded-full bg-zinc-800">
              <div
                className="finance-budget h-full rounded-full bg-accent"
                style={{ width: `${item.value}%` }}
              />
            </div>
          </div>
        ))}
      </div>

      <div className="mt-5 grid grid-cols-4 gap-2">
        {[
          { icon: LayoutDashboard, label: 'Overview' },
          { icon: ArrowLeftRight, label: 'Activity' },
          { icon: ChartPie, label: 'Analytics' },
          { icon: Target, label: 'Goals' },
        ].map(({ icon: Icon, label }, index) => (
          <div
            key={label}
            className={`flex flex-col items-center gap-2 ${
              index === 0 ? 'text-accent' : 'text-muted'
            }`}
          >
            <Icon size={18} />
            <span className="text-[9px]">{label}</span>
          </div>
        ))}
      </div>

      <p className="mono mt-5 text-center text-[9px] text-muted">
        CONCEPT PREVIEW / DEMO DATA
      </p>

    </div>
  )
}
