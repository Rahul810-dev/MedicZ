import { useState } from 'react'
import DoctorCard from './components/dashboard/DoctorCard'
import {
  Activity, Bell, CalendarDays, Check, ChevronRight, Clock3, Dumbbell,
  Heart, HeartPulse, Home, MessageCircle, Pill, Search, Send, ShieldCheck,
  Sparkles, Stethoscope, UserRound, Utensils, Moon, Droplets, Footprints,
  MoreHorizontal, ArrowUpRight, Video, X
} from 'lucide-react'

import DoctorBooking from './pages/DoctorBooking'
import Community from './pages/Community'

import SectionHeading from './components/common/SectionHeading'
import MetricCard from './components/dashboard/MetricCard'

const navItems = [
  { label: 'Home', icon: Home },
  { label: 'Discover', icon: Search },
  { label: 'Bookings', icon: CalendarDays },
  { label: 'Community', icon: MessageCircle },
  { label: 'My Health', icon: HeartPulse },
  { label: 'Profile', icon: UserRound },
]

const services = [
  { label: 'Find a doctor', detail: 'Talk to a specialist', icon: Stethoscope, tint: 'bg-sky-100 text-sky-700' },
  { label: 'Mental wellness', detail: 'Care for your mind', icon: Heart, tint: 'bg-violet-100 text-violet-700' },
  { label: 'Fitness', detail: 'Move at your pace', icon: Dumbbell, tint: 'bg-emerald-100 text-emerald-700' },
  { label: 'Nutrition', detail: 'Build healthy habits', icon: Utensils, tint: 'bg-orange-100 text-orange-700' },
]

const doctors = [
  {
    id: 1,
    name: 'Dr. Sarah Lee',
    specialty: 'Cardiologist',
    experience: '12+ years',
    rating: '4.9',
    image: '/images/doctors/dr-sarah-lee.png',
    price: '₹799',
  },
  {
    id: 2,
    name: 'Dr. Jonathan Miller',
    specialty: 'Dermatologist',
    experience: '10+ years',
    rating: '4.8',
    image: '/images/doctors/dr-jonathan-miller.png',
    price: '₹699',
  },
  {
    id: 3,
    name: 'Dr. Emily Carter',
    specialty: 'Pediatrician',
    experience: '8+ years',
    rating: '4.9',
    image: '/images/doctors/dr-emily-carter.png',
    price: '₹599',
  },
]

export default function App() {
  const today = new Date()
  const fullDate = today.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  })

  const shortDate = today.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  }).toUpperCase()

  const [activeNav, setActiveNav] = useState('Home')
  const [selectedDoctorId, setSelectedDoctorId] = useState(null)
  const [taken, setTaken] = useState(false)
  const [question, setQuestion] = useState('')
  const [showNotice, setShowNotice] = useState(false)

  const submitQuestion = (event) => {
    event.preventDefault()
    if (!question.trim()) return
    setShowNotice(true)
    setQuestion('')
  }

  return (
    <div className="min-h-screen bg-[#f3f9ff] pb-24 md:pb-8">
      <div className="mx-auto flex min-h-screen max-w-[1440px]">
        {/* Desktop sidebar */}
        <aside className="sticky top-0 hidden h-screen w-[250px] shrink-0 flex-col border-r border-sky-100 bg-white px-6 py-7 lg:flex">
          <a href="#" className="mb-10 flex items-center gap-2 text-[23px] font-extrabold tracking-tight text-slate-900">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-sky-600 text-white"><HeartPulse size={21} /></span>
            MedicZ<span className="text-sky-600">.</span>
          </a>
          <p className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[1.5px] text-slate-400">Workspace</p>
          <nav className="space-y-1">
            {navItems.map(({ label, icon: Icon }) => (
              <button key={label} onClick={() => setActiveNav(label)}
                className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold transition ${activeNav === label ? 'bg-sky-50 text-sky-700' : 'text-slate-500 hover:bg-slate-50 hover:text-slate-800'}`}>
                <Icon size={19} /> {label}
                {label === 'Bookings' && <span className="ml-auto h-2 w-2 rounded-full bg-red-500" />}
              </button>
            ))}
          </nav>
          <div className="mt-auto rounded-2xl bg-gradient-to-br from-sky-600 to-blue-700 p-4 text-white">
            <div className="mb-3 grid h-9 w-9 place-items-center rounded-xl bg-white/15"><Sparkles size={19} /></div>
            <p className="text-sm font-bold">Your health journey</p>
            <p className="mt-1 text-xs leading-5 text-sky-100">Small steps today can make a meaningful difference.</p>
            <button className="mt-4 flex items-center gap-1 text-xs font-bold">Explore care <ArrowUpRight size={14} /></button>
          </div>
          <div className="mt-5 flex items-center gap-3 border-t border-slate-100 pt-5">
            <div className="grid h-10 w-10 place-items-center rounded-full bg-sky-100 text-sm font-bold text-sky-700">S</div>
            <div><p className="text-sm font-bold text-slate-800">Sarah Williams</p><p className="text-xs text-slate-400">Patient account</p></div>
          </div>
        </aside>

        <main className="min-w-0 flex-1">
          {/* Header */}
          <header className="sticky top-0 z-20 border-b border-sky-100/80 bg-[#f3f9ff]/90 px-4 py-4 backdrop-blur-xl sm:px-7 lg:px-10">
            <div className="mx-auto flex max-w-[1100px] items-center justify-between">
              <div className="flex items-center gap-3 lg:hidden">
                <span className="grid h-9 w-9 place-items-center rounded-xl bg-sky-600 text-white"><HeartPulse size={20} /></span>
                <span className="text-xl font-extrabold tracking-tight text-slate-900">MedicZ<span className="text-sky-600">.</span></span>
              </div>
              <div className="hidden lg:block">
                <p className="text-xs font-medium text-slate-500">{fullDate}</p>  
                <p className="text-sm font-bold text-slate-800">Your personal health space</p>
              </div>
              <div className="ml-auto flex items-center gap-3">
                <button aria-label="Search" className="grid h-10 w-10 place-items-center rounded-full border border-slate-200 bg-white text-slate-600 hover:bg-sky-50"><Search size={18} /></button>
                <button aria-label="Notifications" className="relative grid h-10 w-10 place-items-center rounded-full border border-slate-200 bg-white text-slate-600 hover:bg-sky-50">
                  <Bell size={18} /><span className="absolute right-2 top-2 h-2 w-2 rounded-full border-2 border-white bg-red-500" />
                </button>
                <div className="grid h-10 w-10 place-items-center rounded-full border-2 border-white bg-gradient-to-br from-sky-200 to-blue-300 text-sm font-bold text-sky-900 shadow-sm">SW</div>
              </div>
            </div>
          </header>

          {activeNav === 'Home' ? (
             <div className="mx-auto max-w-[1100px] space-y-7 px-4 py-7 sm:px-7 lg:px-10 lg:py-9">
            {/* Greeting and assistant */}
            <section className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
              <div>
                <h1 className="text-[29px] font-extrabold tracking-[-1.2px] text-slate-900 sm:text-[34px]">Good morning, Sarah <span>👋</span></h1>
                <p className="mt-2 text-sm text-slate-500">A little care every day goes a long way.</p>
              </div>
              <div className="flex items-center gap-2 rounded-full border border-emerald-100 bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-700">
                <ShieldCheck size={15} /> Your health space is private
              </div>
            </section>

            <section className="overflow-hidden rounded-[25px] bg-gradient-to-r from-[#147ac4] via-[#2998df] to-[#70c4f5] p-5 text-white shadow-[0_12px_30px_rgba(35,137,203,0.18)] sm:p-6">
              <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div className="max-w-[510px]">
                  <div className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-[1.4px] text-sky-100"><Sparkles size={15} /> MedicZ health assistant</div>
                  <h2 className="text-xl font-bold tracking-tight sm:text-2xl">How can I help you today?</h2>
                  <p className="mt-1 text-sm text-sky-50">Ask a general health question or find the right care service.</p>
                  <form onSubmit={submitQuestion} className="mt-4 flex max-w-[520px] items-center rounded-full bg-white p-1.5 pl-4 shadow-sm">
                    <input value={question} onChange={(e) => setQuestion(e.target.value)} placeholder="Ask anything about your health..." className="min-w-0 flex-1 bg-transparent text-sm text-slate-800 outline-none placeholder:text-slate-400" />
                    <button aria-label="Send question" className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-slate-900 text-white transition hover:bg-slate-700"><Send size={16} /></button>
                  </form>
                  {showNotice && <p className="mt-2 text-xs text-white">Demo only: AI health assistance will be connected in a later phase.</p>}
                </div>
                <div className="hidden h-28 w-28 shrink-0 place-items-center rounded-full border border-white/30 bg-white/15 md:grid">
                  <div className="grid h-20 w-20 place-items-center rounded-full bg-white/15"><HeartPulse size={42} strokeWidth={1.3} /></div>
                </div>
              </div>
            </section>

            {/* Overview */}
            <section>
              <SectionHeading title="Today's overview" action="View health history" />
              <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
                <MetricCard icon={HeartPulse} label="Heart rate" value="76" unit="bpm" iconClass="bg-rose-50 text-rose-500">
                  <div className="mt-3 flex items-center gap-1.5 text-xs font-medium text-emerald-600"><span className="h-1.5 w-1.5 rounded-full bg-emerald-500" /> Sample reading</div>
                </MetricCard>
                <MetricCard icon={Moon} label="Sleep quality" value="7h 24m" unit="" iconClass="bg-indigo-50 text-indigo-500">
                  <p className="mt-3 text-xs text-slate-500">Last night's sleep</p>
                </MetricCard>
                <MetricCard icon={Droplets} label="Water intake" value="1.5" unit="L / 2L" iconClass="bg-sky-50 text-sky-600">
                  <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-sky-100"><div className="h-full w-[75%] rounded-full bg-sky-500" /></div>
                </MetricCard>
                <MetricCard icon={Footprints} label="Steps" value="6,240" unit="steps" iconClass="bg-amber-50 text-amber-600">
                  <p className="mt-3 text-xs text-slate-500">Daily goal: 8,000</p>
                </MetricCard>
              </div>
              <p className="mt-2 text-[11px] text-slate-400">Illustrative sample values only — not connected to a medical device.</p>
            </section>

            {/* Services */}
                        
            {/* Featured Specialists */}
            <section>
              <SectionHeading
                title="Meet our specialists"
                action="View all doctors"
              />

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {doctors.map((doctor) => (
                  <DoctorCard
                    key={doctor.id}
                    {...doctor}
                    onViewProfile={() => {
                      setSelectedDoctorId(doctor.id)
                      setActiveNav('Discover')
                    }}
                  />
                ))}
              </div>
            </section>


            {/* Medication and appointment */}
            <section className="grid gap-4 xl:grid-cols-[1fr_1.2fr]">
              <div className="rounded-[22px] border border-slate-100 bg-white p-5 shadow-[0_5px_18px_rgba(39,94,135,0.045)]">
                <SectionHeading title="Medication reminder" action="View all" />
                <div className="flex items-start gap-3 rounded-2xl bg-sky-50 p-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-white text-sky-700"><Pill size={22} /></span>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-bold text-slate-900">Vitamin D3</p>
                    <p className="mt-0.5 text-xs text-slate-500">Sample schedule · 1 tablet</p>
                    <div className="mt-2 flex items-center gap-1.5 text-xs font-semibold text-sky-700"><Clock3 size={13} /> 8:00 PM</div>
                  </div>
                  <span className="rounded-full bg-white px-2.5 py-1 text-[10px] font-bold text-sky-700">UPCOMING</span>
                </div>
                <button onClick={() => setTaken(!taken)} className={`mt-3 flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-bold transition ${taken ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-900 text-white hover:bg-slate-700'}`}>
                  {taken ? <><Check size={16} /> Marked as taken (demo)</> : 'Mark as taken (demo)'}
                </button>
                <p className="mt-2 text-center text-[10px] text-slate-400">Sample reminder only. Follow your clinician's prescription.</p>
              </div>

              <div className="rounded-[22px] border border-slate-100 bg-white p-5 shadow-[0_5px_18px_rgba(39,94,135,0.045)]">
                <SectionHeading title="Upcoming appointment" action="All bookings" />
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                  <div className="h-[130px] w-full shrink-0 overflow-hidden rounded-2xl bg-sky-50 sm:w-[125px]">
                    <img
                      src="/images/doctors/dr-sarah-lee.png"
                      alt="Dr. Sarah Lee - Cardiologist"
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-[10px] font-bold uppercase tracking-[1.2px] text-sky-700">Cardiology</p>
                    <h3 className="mt-1 text-lg font-bold text-slate-900">Dr. Sarah Lee</h3>
                    <p className="mt-1 text-xs text-slate-500">Cardiology specialist · Sample profile</p>
                    <div className="mt-3 flex flex-wrap gap-3 text-xs font-semibold text-slate-600">
                      <span className="flex items-center gap-1"><CalendarDays size={14} /> {`Tomorrow, ${new Date(today.getFullYear(), today.getMonth(), today.getDate() + 1).toLocaleDateString('en-US', {month: 'short',day: 'numeric',})}`}</span>
                      <span className="flex items-center gap-1"><Clock3 size={14} /> 4:30 PM</span>
                    </div>
                  </div>
                  <button aria-label="Appointment details" className="grid h-10 w-10 shrink-0 place-items-center self-end rounded-full bg-sky-600 text-white hover:bg-sky-700 sm:self-center"><ArrowUpRight size={18} /></button>
                </div>
                <div className="mt-4 flex items-center justify-between rounded-xl border border-slate-100 px-3 py-2.5">
                  <span className="flex items-center gap-2 text-xs font-semibold text-slate-600"><Video size={15} className="text-sky-600" /> Video consultation</span>
                  <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[10px] font-bold text-emerald-700">CONFIRMED</span>
                </div>
              </div>
            </section>

            <footer className="border-t border-sky-100 pt-5 text-center text-[11px] text-slate-400">
              MedicZ is a product concept. Sample data is for interface demonstration only.
            </footer>
            </div>
              ) : activeNav === 'Discover' ? (
                <DoctorBooking
                  initialDoctorId={selectedDoctorId}
                  onInitialDoctorHandled={() => setSelectedDoctorId(null)}
                />
              ) : activeNav === 'Community' ? (
                <Community />
              ) : (
                <div className="mx-auto max-w-[1100px] px-4 py-7 sm:px-7 lg:px-10">
                  <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
                    <h2 className="text-xl font-bold text-slate-900">{activeNav}</h2>
                    <p className="mt-2 text-sm text-slate-500">
                      This section is coming soon.
                    </p>
                  </div>
                </div>
              )}
        </main>
      </div>

      {/* Mobile bottom navigation */}
      <nav className="fixed inset-x-0 bottom-0 z-30 border-t border-slate-200/80 bg-white/95 px-2 pb-[max(10px,env(safe-area-inset-bottom))] pt-2 backdrop-blur-xl lg:hidden">
        <div className="mx-auto flex max-w-lg items-center justify-around">
          {navItems.map(({ label, icon: Icon }) => (
            <button key={label} onClick={() => setActiveNav(label)} className={`flex min-w-[58px] flex-col items-center gap-1 rounded-xl px-2 py-1.5 text-[10px] font-semibold transition ${activeNav === label ? 'text-sky-700' : 'text-slate-400'}`}>
              <span className={`grid h-8 w-9 place-items-center rounded-xl ${activeNav === label ? 'bg-sky-50' : ''}`}><Icon size={19} /></span>
              {label}
            </button>
          ))}
        </div>
      </nav>
    </div>
  )
}
