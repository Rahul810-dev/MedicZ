
import { useEffect, useMemo, useState } from 'react'
import {
  Search,
  Star,
  CalendarDays,
  Clock3,
  Video,
  MapPin,
  ArrowLeft,
  CheckCircle2,
  Stethoscope,
  SlidersHorizontal,
} from 'lucide-react'

const doctors = [
  {
    id: 1,
    name: 'Dr. Sarah Lee',
    specialty: 'Cardiologist',
    experience: '12+ years',
    rating: '4.9',
    reviews: 248,
    price: 799,
    image: '/images/doctors/dr-sarah-lee.png',
    about:
      'Specializes in preventive cardiology, heart health assessments and long-term cardiovascular care.',
  },
  {
    id: 2,
    name: 'Dr. Jonathan Miller',
    specialty: 'Dermatologist',
    experience: '10+ years',
    rating: '4.8',
    reviews: 186,
    price: 699,
    image: '/images/doctors/dr-jonathan-miller.png',
    about:
      'Focuses on general dermatology, skincare consultations and common skin conditions.',
  },
  {
    id: 3,
    name: 'Dr. Emily Carter',
    specialty: 'Pediatrician',
    experience: '8+ years',
    rating: '4.9',
    reviews: 152,
    price: 599,
    image: '/images/doctors/dr-emily-carter.png',
    about:
      'Provides general pediatric consultations, child wellness guidance and preventive care.',
  },
]

const specialties = [
  'All',
  'Cardiologist',
  'Dermatologist',
  'Pediatrician',
]

const slots = [
  '09:00 AM',
  '10:00 AM',
  '11:30 AM',
  '12:30 PM',
  '02:00 PM',
  '04:30 PM',
]

export default function DoctorBooking({
  initialDoctorId,
  onInitialDoctorHandled,
}) {
  const [search, setSearch] = useState('')
  const [specialty, setSpecialty] = useState('All')
  const [selectedDoctor, setSelectedDoctor] = useState(null)
  const [date, setDate] = useState('')
  const [slot, setSlot] = useState('')
  const [consultation, setConsultation] = useState('Video')
  const [confirmed, setConfirmed] = useState(false)

  useEffect(() => {
    if (!initialDoctorId) return

    const doctor = doctors.find(
      (item) => item.id === initialDoctorId
    )

    if (doctor) {
      openDoctor(doctor)
    }

    onInitialDoctorHandled?.()
  }, [initialDoctorId])

  const filteredDoctors = useMemo(() => {
    return doctors.filter((doctor) => {
      const matchesSearch =
        doctor.name.toLowerCase().includes(search.toLowerCase()) ||
        doctor.specialty.toLowerCase().includes(search.toLowerCase())

      const matchesSpecialty =
        specialty === 'All' || doctor.specialty === specialty

      return matchesSearch && matchesSpecialty
    })
  }, [search, specialty])

  const openDoctor = (doctor) => {
    setSelectedDoctor(doctor)
    setDate('')
    setSlot('')
    setConfirmed(false)
  }

  const closeDoctor = () => {
    setSelectedDoctor(null)
    setConfirmed(false)
  }

  const confirmBooking = () => {
    if (!date || !slot || !selectedDoctor) return
    setConfirmed(true)
  }

  if (selectedDoctor) {
    return (
      <div className="space-y-6">

        <button
          onClick={closeDoctor}
          className="flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-sky-700"
        >
          <ArrowLeft size={18} />
          Back to specialists
        </button>

        <div className="overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-sm">

          <div className="grid md:grid-cols-2">

            <div className="relative min-h-[300px] bg-sky-50">
              <img
                src={selectedDoctor.image}
                alt={selectedDoctor.name}
                className="absolute inset-0 h-full w-full object-cover object-top"
              />
            </div>

            <div className="space-y-5 p-6 md:p-8">

              <div>
                <p className="text-sm font-semibold text-sky-600">
                  {selectedDoctor.specialty}
                </p>

                <h1 className="mt-2 text-3xl font-bold text-slate-900">
                  {selectedDoctor.name}
                </h1>

                <p className="mt-2 text-sm text-slate-500">
                  {selectedDoctor.about}
                </p>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div className="rounded-xl bg-sky-50 p-3">
                  <Star className="text-amber-500" size={18} />
                  <p className="mt-2 font-bold">{selectedDoctor.rating}</p>
                  <p className="text-xs text-slate-500">Rating</p>
                </div>

                <div className="rounded-xl bg-sky-50 p-3">
                  <Stethoscope className="text-sky-600" size={18} />
                  <p className="mt-2 font-bold">
                    {selectedDoctor.experience}
                  </p>
                  <p className="text-xs text-slate-500">Experience</p>
                </div>

                <div className="rounded-xl bg-sky-50 p-3">
                  <CheckCircle2 className="text-emerald-600" size={18} />
                  <p className="mt-2 font-bold">{selectedDoctor.reviews}</p>
                  <p className="text-xs text-slate-500">Reviews</p>
                </div>
              </div>

              <div className="rounded-2xl border border-slate-100 p-4">
                <p className="text-sm text-slate-500">
                  Consultation fee
                </p>
                <p className="mt-1 text-3xl font-bold text-slate-900">
                  ₹{selectedDoctor.price}
                  <span className="text-sm font-normal text-slate-500">
                    {' '} / session
                  </span>
                </p>
              </div>

            </div>
          </div>

          <div className="border-t border-slate-100 p-6 md:p-8">

            {confirmed ? (
              <div className="rounded-2xl bg-emerald-50 p-6 text-center">
                <CheckCircle2
                  size={48}
                  className="mx-auto text-emerald-600"
                />
                <h2 className="mt-3 text-xl font-bold text-slate-900">
                  Booking request created!
                </h2>
                <p className="mt-2 text-sm text-slate-600">
                  {selectedDoctor.name} · {date} · {slot}
                </p>
                <p className="mt-2 text-xs text-slate-500">
                  This is a frontend demonstration. No real appointment
                  has been booked.
                </p>
                <button
                  onClick={closeDoctor}
                  className="mt-5 rounded-xl bg-sky-600 px-6 py-3 font-semibold text-white hover:bg-sky-700"
                >
                  Back to doctors
                </button>
              </div>
            ) : (
              <div className="grid gap-7 lg:grid-cols-2">

                <div className="space-y-4">
                  <h2 className="text-xl font-bold text-slate-900">
                    Book your appointment
                  </h2>

                  <label className="block text-sm font-semibold text-slate-700">
                    Select consultation date
                    <div className="mt-2 flex items-center gap-3 rounded-xl border border-slate-200 p-3">
                      <CalendarDays className="text-sky-600" size={20} />
                      <input
                        type="date"
                        min={new Date().toLocaleDateString('en-CA')}
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        className="w-full bg-transparent outline-none"
                      />
                    </div>
                  </label>

                  <div>
                    <p className="text-sm font-semibold text-slate-700">
                      Available time slots
                    </p>

                    <div className="mt-3 grid grid-cols-3 gap-2">
                      {slots.map((time) => (
                        <button
                          key={time}
                          onClick={() => setSlot(time)}
                          className={`rounded-xl border px-2 py-3 text-xs font-semibold transition ${
                            slot === time
                              ? 'border-sky-600 bg-sky-600 text-white'
                              : 'border-slate-200 text-slate-600 hover:border-sky-400'
                          }`}
                        >
                          {time}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="font-bold text-slate-900">
                    Consultation type
                  </h3>

                  <div className="grid grid-cols-2 gap-3">
                    <button
                      onClick={() => setConsultation('Video')}
                      className={`rounded-xl border p-4 text-sm font-semibold ${
                        consultation === 'Video'
                          ? 'border-sky-600 bg-sky-50 text-sky-700'
                          : 'border-slate-200 text-slate-600'
                      }`}
                    >
                      <Video className="mx-auto mb-2" size={22} />
                      Video visit
                    </button>

                    <button
                      onClick={() => setConsultation('In-person')}
                      className={`rounded-xl border p-4 text-sm font-semibold ${
                        consultation === 'In-person'
                          ? 'border-sky-600 bg-sky-50 text-sky-700'
                          : 'border-slate-200 text-slate-600'
                      }`}
                    >
                      <MapPin className="mx-auto mb-2" size={22} />
                      In-person
                    </button>
                  </div>

                  <div className="rounded-xl bg-sky-50 p-4">
                    <p className="text-sm text-slate-500">
                      Estimated consultation fee
                    </p>
                    <p className="mt-1 text-2xl font-bold text-slate-900">
                      ₹{selectedDoctor.price}
                    </p>
                  </div>

                  <button
                    onClick={confirmBooking}
                    disabled={!date || !slot}
                    className="w-full rounded-xl bg-slate-950 px-5 py-4 font-semibold text-white transition hover:bg-sky-700 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    Confirm booking request
                  </button>

                  <p className="text-center text-xs text-slate-400">
                    Demo only. Payment and real availability are not connected.
                  </p>
                </div>

              </div>
            )}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-7">

      <div>
        <p className="text-sm font-semibold text-sky-600">
          MEDICZ CARE
        </p>
        <h1 className="mt-2 text-3xl font-bold text-slate-900">
          Find your specialist
        </h1>
        <p className="mt-2 text-sm text-slate-500">
          Connect with healthcare professionals for your care journey.
        </p>
      </div>

      <div className="flex flex-col gap-3 md:flex-row">

        <div className="flex flex-1 items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3">
          <Search className="text-slate-400" size={20} />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search doctors or specialties..."
            className="w-full bg-transparent text-sm outline-none"
          />
        </div>

        <div className="flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-4">
          <SlidersHorizontal size={18} className="text-sky-600" />
          <select
            value={specialty}
            onChange={(e) => setSpecialty(e.target.value)}
            className="bg-transparent py-3 text-sm outline-none"
          >
            {specialties.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

      </div>

      <div className="flex items-center justify-between">
        <h2 className="text-lg font-bold text-slate-900">
          Available specialists
        </h2>
        <span className="text-sm text-slate-500">
          {filteredDoctors.length} doctors
        </span>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">

        {filteredDoctors.map((doctor) => (
          <article
            key={doctor.id}
            className="overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
          >

            <div className="relative h-56 bg-sky-50">
              <img
                src={doctor.image}
                alt={doctor.name}
                className="h-full w-full object-cover object-top"
              />

              <span className="absolute right-3 top-3 rounded-full bg-white px-3 py-2 text-xs font-semibold text-slate-700 shadow">
                {doctor.experience}
              </span>
            </div>

            <div className="space-y-4 p-5">

              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="font-bold text-slate-900">
                    {doctor.name}
                  </h3>
                  <p className="mt-1 text-sm text-slate-500">
                    {doctor.specialty}
                  </p>
                </div>

                <span className="flex items-center gap-1 text-sm font-semibold text-amber-500">
                  <Star size={15} fill="currentColor" />
                  {doctor.rating}
                </span>
              </div>

              <div className="flex items-center justify-between border-t border-slate-100 pt-4">
                <div>
                  <p className="text-xs text-slate-400">
                    Consultation fee
                  </p>
                  <p className="mt-1 font-bold text-slate-900">
                    ₹{doctor.price}
                  </p>
                </div>

                <button
                  onClick={() => openDoctor(doctor)}
                  className="rounded-full bg-sky-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-sky-700"
                >
                  View profile ↗
                </button>
              </div>

            </div>
          </article>
        ))}

      </div>

      {filteredDoctors.length === 0 && (
        <div className="rounded-2xl bg-white p-10 text-center">
          <Search className="mx-auto text-slate-300" size={36} />
          <h3 className="mt-3 font-bold text-slate-800">
            No specialists found
          </h3>
          <p className="mt-1 text-sm text-slate-500">
            Try a different name or specialty.
          </p>
        </div>
      )}

    </div>
  )
}
