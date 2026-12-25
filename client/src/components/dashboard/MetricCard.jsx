import { MoreHorizontal } from 'lucide-react'

function MetricCard({
  icon: Icon,
  label,
  value,
  unit,
  note,
  iconClass,
  children
}) {
  return (
    <div className="rounded-2xl border border-slate-100 bg-white p-4 shadow-[0_5px_18px_rgba(39,94,135,0.045)]">

      <div className="mb-3 flex items-center justify-between">

        <div className="flex items-center gap-2 text-sm font-semibold text-slate-600">

          <span className={`grid h-8 w-8 place-items-center rounded-xl ${iconClass}`}>
            <Icon size={17} />
          </span>

          {label}

        </div>

        <button aria-label={`More ${label} options`} className="text-slate-400">
          <MoreHorizontal size={19} />
        </button>

      </div>

      <div className="flex items-end gap-1">

        <span className="text-[28px] font-bold leading-none tracking-tight text-slate-900">
          {value}
        </span>

        <span className="pb-0.5 text-xs font-medium text-slate-500">
          {unit}
        </span>

      </div>

      {children || (
        <p className="mt-2 text-xs text-slate-500">
          {note}
        </p>
      )}

    </div>
  )
}

export default MetricCard