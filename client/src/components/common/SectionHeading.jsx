function SectionHeading({ title, action }) {
  return (
    <div className="mb-3 flex items-center justify-between">

      <h2 className="text-[16px] font-bold tracking-[-0.3px] text-slate-900">
        {title}
      </h2>

      {action && (
        <button className="text-sm font-semibold text-sky-700 hover:text-sky-900">
          {action}
        </button>
      )}

    </div>
  )
}

export default SectionHeading