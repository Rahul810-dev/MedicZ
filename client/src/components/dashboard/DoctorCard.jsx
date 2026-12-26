
import { Star, ArrowUpRight } from 'lucide-react'

function DoctorCard({
  id,
  name,
  specialty,
  experience,
  rating,
  image,
  price,
  onViewProfile,
}) {
  return (
    <div className="min-w-0 overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm">
      <div className="relative h-44 overflow-hidden bg-sky-50">
        <img
          src={image}
          alt={name}
          className="h-full w-full object-cover object-top"
        />

        <div className="absolute right-3 top-3 rounded-full bg-white px-2 py-1 text-xs font-semibold text-slate-800 shadow-sm">
          {experience} experience
        </div>
      </div>

      <div className="p-4">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h3 className="font-bold text-slate-900">{name}</h3>
            <p className="mt-1 text-xs text-slate-500">{specialty}</p>
          </div>

          <div className="flex items-center gap-1 text-xs font-semibold text-amber-500">
            <Star size={14} fill="currentColor" />
            {rating}
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between">
          <p className="text-sm font-bold text-slate-900">
            {price}
            <span className="text-xs font-normal text-slate-500">
              / session
            </span>
          </p>

          <button
            onClick={onViewProfile}
            className="flex items-center gap-1 rounded-full bg-sky-600 px-3 py-2 text-xs font-semibold text-white transition hover:bg-sky-700"
          >
            View profile
            <ArrowUpRight size={14} />
          </button>
        </div>
      </div>
    </div>
  )
}

export default DoctorCard
