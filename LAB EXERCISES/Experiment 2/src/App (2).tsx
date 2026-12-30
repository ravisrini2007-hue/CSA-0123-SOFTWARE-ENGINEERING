import { useRef, useState, type FormEvent, type ReactNode } from 'react'

const paths: Record<string, ReactNode> = {
  bus: <><rect x="4" y="3" width="16" height="16" rx="4"/><path d="M4 12h16M8 19v2m8-2v2M2 9v4m20-4v4M8 15.5h.01m8 0h.01M8 6h8"/></>,
  ticket: <><path d="M3 5h18v4a3 3 0 0 0 0 6v4H3v-4a3 3 0 0 0 0-6zM15 5v2m0 4v2m0 4v2"/></>,
  user: <><circle cx="12" cy="8" r="4"/><path d="M4 21v-2a5 5 0 0 1 5-5h6a5 5 0 0 1 5 5v2"/></>,
  pin: <><path d="M20 10c0 5-8 11-8 11s-8-6-8-11a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></>,
  origin: <><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/></>,
  calendar: <><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4m10-4v4M3 10h18M8 15h2m4 0h2"/></>,
  search: <><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4 4"/></>,
  swap: <path d="M4 8h15m-4-4 4 4-4 4M20 16H5m4-4-4 4 4 4"/>,
  arrow: <path d="M4 12h16m-6-6 6 6-6 6"/>,
  back: <path d="M20 12H4m6-6-6 6 6 6"/>,
  shield: <><path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z"/><path d="m8.5 12 2.5 2.5 4.5-5"/></>,
  bolt: <path d="m13 2-9 12h7l-1 8 10-12h-7z"/>,
  headset: <path d="M3 14v-2a9 9 0 0 1 18 0v5a4 4 0 0 1-4 4h-4M3 13h3a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zm18 0h-3a2 2 0 0 0-2 2v2a2 2 0 0 0 2 2h1"/>,
  star: <path d="m12 3 2.7 5.5 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>,
  seat: <><rect x="6" y="3" width="12" height="14" rx="4"/><path d="M4 12v6a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-6"/></>,
  check: <path d="m5 12 4 4L19 6"/>,
  card: <><rect x="2" y="5" width="20" height="14" rx="3"/><path d="M2 10h20m-15 5h3"/></>,
  bank: <path d="m3 8 9-5 9 5H3zm2 12h14M7 11v6m5-6v6m5-6v6"/>,
  wifi: <><path d="M3 9a14 14 0 0 1 18 0M6 13a9 9 0 0 1 12 0m-9 4a4 4 0 0 1 6 0m-3 3h.01"/></>,
  clock: <><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>,
  snow: <path d="M12 2v20M3.3 7l17.4 10m0-10L3.3 17M9 4l3 3 3-3m-6 16 3-3 3 3"/>,
}

function Icon({ name, size = 20 }: { name: string; size?: number }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">{paths[name]}</svg>
}

function Coach() {
  return <svg aria-hidden="true" viewBox="0 0 660 360" className="h-full w-full overflow-visible">
    <defs>
      <linearGradient id="coach-body" x1="0" x2=".35" y1="0" y2="1" gradientUnits="objectBoundingBox"><stop stopColor="#fff"/><stop offset=".65" stopColor="#edf5ff"/><stop offset="1" stopColor="#9cbaf0"/></linearGradient>
      <linearGradient id="coach-glass" x1="0" x2=".34" y1="0" y2="1"><stop stopColor="#4375c7"/><stop offset="1" stopColor="#122958"/></linearGradient>
      <linearGradient id="coach-blue" x1="0" x2="1" y1="0" y2=".5"><stop stopColor="#407df6"/><stop offset="1" stopColor="#184bcc"/></linearGradient>
      <linearGradient id="coach-hills"><stop stopColor="#8bb7ff" stopOpacity=".02"/><stop offset="1" stopColor="#8bb7ff" stopOpacity=".42"/></linearGradient>
    </defs>
    <circle cx="452" cy="154" r="132" fill="#78a9ff" opacity=".28"/>
    <circle cx="452" cy="154" r="151" fill="none" stroke="#a1c4ff" opacity=".22"/>
    <path d="M35 220 151 104q10-10 22 0l90 84 55-49q9-8 19 0l72 65 75-45q8-5 15 0l156 96v44H35Z" fill="url(#coach-hills)"/>
    <path d="M92 132h65m-48-10h62m377-48h71m-58-10h42M56 263h560m-591 28h613" fill="none" stroke="#a6c9ff" strokeWidth="2" strokeLinecap="round" opacity=".43"/>
    <path d="M576 148h44m-22-8v16M266 69h18m-9-9v18" stroke="#c4dbff" strokeWidth="2" opacity=".65"/>
    <ellipse cx="359" cy="297" rx="267" ry="21" fill="#113994" opacity=".44"/>
    <ellipse cx="364" cy="294" rx="224" ry="10" fill="#112e75" opacity=".48"/>
    <path d="M123 263v-89q0-25 28-33l307-26q58-4 88 30l35 53q13 22 13 58v13q0 14-15 17l-413-5q-43-1-43-18Z" fill="url(#coach-body)" stroke="#d6e7ff" strokeWidth="2"/>
    <path d="M125 230q85 17 178-5 132-33 219 7l70 16v20q0 16-17 18l-411-5q-34-2-39-17Z" fill="url(#coach-blue)"/>
    <path d="M126 228q71 20 166-4 104-26 190-6l47 15q-117-16-215 9-123 30-188 6Z" fill="#ff973c"/>
    <path d="M131 173q0-14 21-19l313-25q22-2 42 4l-9 68q-13 7-32 7l-315 8q-20 0-20-12Z" fill="url(#coach-glass)"/>
    <path d="m517 135-10 66q33 17 67 10l-29-49q-10-16-28-27Z" fill="url(#coach-glass)"/>
    <path d="m152 158 68-6-39 61-29 1Zm105-8 93-8-42 68-87 2Zm154-13 56-5q15-1 26 2l-66 73-60 1Zm115 8 15 10-25 48-6-3Z" fill="#a4cbff" opacity=".17"/>
    <path d="m180 152-3 63m48-67-3 65m47-69-3 68m51-71-3 69m49-71-4 70m48-74-4 73m47-77-5 76" stroke="#9db9eb" strokeWidth="2" opacity=".55"/>
    <path d="m537 208 26 3m-47-10 30 8" stroke="#0d204b" strokeWidth="2" strokeLinecap="round"/>
    <path d="M571 218q15 0 16 14m-14-14 9-8q4-3 8 1l4 9q1 5-4 6l-8 1" fill="#264578"/>
    <path d="M523 238q32 7 63-1l2 11q-30 9-64-1Z" fill="#e5f3ff"/>
    <path d="M527 256q31 5 56-2l-1 14q-29 8-55 0Z" fill="#18356e"/>
    <path d="M544 260h19m-19 4h19" stroke="#738fca" strokeWidth="1.5"/>
    <path d="M137 258h13m301-32h23m-241 40h162" stroke="#a9c8ff" strokeWidth="2" strokeLinecap="round"/>
    <path d="M251 248v28m92-43v45m60-48v49" stroke="#1245b9" opacity=".65"/>
    <g fill="#172b53"><circle cx="201" cy="277" r="28"/><circle cx="476" cy="278" r="29"/></g>
    <g fill="#b2c8ed" stroke="#536e9f" strokeWidth="3"><circle cx="201" cy="277" r="15"/><circle cx="476" cy="278" r="16"/></g>
    <g fill="none" stroke="#edf5ff" strokeWidth="2"><circle cx="201" cy="277" r="8"/><circle cx="476" cy="278" r="8"/></g>
    <path d="M90 303h52m430 1h44" stroke="#83b3ff" strokeWidth="2" strokeLinecap="round" opacity=".55"/>
  </svg>
}

function Landmark({ index }: { index: number }) {
  return <svg aria-hidden="true" viewBox="0 0 48 48" width="36" height="36" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    {index === 0 ? <><path d="M7 38h34M11 38V20h26v18M9 20h30M15 20v-7h18v7m-14-7 5-6 5 6M19 38v-7a5 5 0 0 1 10 0v7M14.5 25v4m19-4v4M11 20v-5m26 5v-5"/><path d="M20 17h8"/></> : index === 1 ? <><path d="M6 38h36M11 38V21h26v17M8 21h32M14 21V17l10-8 10 8v4M16 38V25m16 13V25M21 38V26h6v12M24 9V6m-11 8-3 3m25-3 3 3"/></> : <><path d="M6 38h36M12 38V20h24v18M9 20h30M16 20v-6h16v6m-12-6V9h8v5M24 6v3M17 25h14m-14 5h14m-11 8v-4h8v4M9 38V27m30 11V27"/></>}
  </svg>
}

const cities = ['Bengaluru', 'Chennai', 'Hyderabad', 'Mumbai', 'Pune', 'Goa', 'Delhi', 'Jaipur']
const routes = [
  { from: 'Bengaluru', to: 'Chennai', tone: 'bg-blue-50 text-blue-700' },
  { from: 'Mumbai', to: 'Pune', tone: 'bg-orange-50 text-orange-700' },
  { from: 'Hyderabad', to: 'Bengaluru', tone: 'bg-violet-50 text-violet-700' },
]
const buses = [
  { name: 'Orange Travels', type: 'AC Sleeper (2+2)', depart: '22:30', arrive: '04:45', duration: '6h 15m', price: 849, rating: '4.6', overnight: true },
  { name: 'IntrCity SmartBus', type: 'AC Seater (2+2)', depart: '08:00', arrive: '14:30', duration: '6h 30m', price: 699, rating: '4.4', overnight: false },
  { name: 'VRL Travels', type: 'AC Semi Sleeper (2+2)', depart: '23:15', arrive: '05:45', duration: '6h 30m', price: 999, rating: '4.8', overnight: true },
]
type Bus = typeof buses[number]
type Trip = { from: string; to: string; date: string; count: number }
type Booking = { id: string; trip: Trip; bus: Bus; seats: string[]; board: string; drop: string; total: number }
type View = 'home' | 'welcome' | 'login' | 'results' | 'details' | 'seats' | 'passengers' | 'payment' | 'confirmation' | 'bookings'

function day(offset = 0) {
  const d = new Date()
  d.setDate(d.getDate() + offset)
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}
const niceDay = (value: string) => new Date(`${value}T12:00:00`).toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })
const money = (value: number) => `₹${value.toLocaleString('en-IN')}`
const fare = (bus: Bus, count: number) => { const base = bus.price * count; const tax = Math.round(base * .05); return { base, tax, total: base + tax } }
const card = 'rounded-[20px] border border-line bg-white shadow-[0_3px_12px_#203d7007]'
const label = 'text-sm font-semibold text-muted'
const input = 'min-h-12 w-full min-w-0 rounded-xl border border-line bg-white px-3.5 text-sm font-semibold text-ink'
const primary = 'inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-brand px-5 text-sm font-bold text-white hover:bg-blue-800 disabled:cursor-not-allowed disabled:bg-slate-300 disabled:text-slate-700'
const secondary = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-line bg-white px-4 text-sm font-bold text-ink hover:bg-blue-50'

function Brand() {
  return <span className="inline-flex items-center gap-2.5"><span className="grid size-10 place-items-center rounded-[12px] bg-brand text-white shadow-[0_3px_8px_#2055d733]"><Icon name="bus" size={23}/></span><span className="text-[24px] font-extrabold tracking-[-.065em] text-ink">Quick<span className="text-brand">Bus</span><span className="text-[#be510b]">.</span></span></span>
}

function Field({ title, children }: { title: string; children: ReactNode }) {
  return <label className="grid min-w-0 gap-2"><span className={label}>{title}</span>{children}</label>
}

function RouteName({ trip }: { trip: Trip }) {
  return <span className="inline-flex flex-wrap items-center gap-x-2 gap-y-1">{trip.from}<span className="text-brand"><Icon name="arrow" size={17}/></span>{trip.to}</span>
}

function BookingInfo({ booking }: { booking: Booking }) {
  return <div className={`${card} grid gap-4 p-5 sm:p-6`}>
    <div className="flex flex-wrap items-center justify-between gap-2"><strong className="text-lg"><RouteName trip={booking.trip}/></strong><span className="rounded-full bg-blue-50 px-3 py-1 text-sm font-bold text-brand">{booking.id}</span></div>
    <p className="text-sm text-muted">{niceDay(booking.trip.date)} · {booking.bus.name} · {booking.bus.type}</p>
    <div className="grid gap-4 border-t border-line pt-4 sm:grid-cols-2">
      <div><p className={label}>Boarding · {booking.bus.depart}</p><p className="mt-1 text-sm font-bold">{booking.board}</p></div>
      <div><p className={label}>Dropping · {booking.bus.arrive}{booking.bus.overnight ? ' (+1 day)' : ''}</p><p className="mt-1 text-sm font-bold">{booking.drop}</p></div>
    </div>
    <div className="flex flex-wrap justify-between gap-2 border-t border-line pt-4 text-sm"><span>Seats: <strong>{booking.seats.join(', ')}</strong></span><strong>{money(booking.total)}</strong></div>
  </div>
}

export default function App() {
  const [view, setView] = useState<View>('home')
  const [trip, setTrip] = useState<Trip>({ from: 'Bengaluru', to: 'Chennai', date: day(1), count: 1 })
  const [bus, setBus] = useState<Bus>(buses[0])
  const [board, setBoard] = useState('')
  const [drop, setDrop] = useState('')
  const [seats, setSeats] = useState<string[]>([])
  const [error, setError] = useState('')
  const [sort, setSort] = useState('recommended')
  const [method, setMethod] = useState('UPI')
  const [mode, setMode] = useState<'login' | 'signup'>('login')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [signedIn, setSignedIn] = useState(false)
  const [historyTab, setHistoryTab] = useState<'upcoming' | 'previous'>('upcoming')
  const [latest, setLatest] = useState<Booking>()
  const [bookings, setBookings] = useState<Booking[]>(() => [{
    id: 'QB-10482', trip: { from: 'Mumbai', to: 'Pune', date: day(-14), count: 1 }, bus: buses[1], seats: ['A2'], board: 'Mumbai Central Bus Stand', drop: 'Pune Central Bus Stand', total: fare(buses[1], 1).total,
  }])
  const [people, setPeople] = useState<Record<string, { name: string; age: string; gender: string }>>({})
  const mainRef = useRef<HTMLElement>(null)
  const totals = fare(bus, trip.count)
  const patchTrip = (value: Partial<Trip>) => { setTrip(current => ({ ...current, ...value })); setError('') }
  function go(next: View) {
    setError('')
    setView(next)
    window.scrollTo(0, 0)
    requestAnimationFrame(() => mainRef.current?.focus({ preventScroll: true }))
  }
  function search(event: FormEvent) {
    event.preventDefault()
    if (trip.from === trip.to) { setError('Choose a destination different from your departure city.'); return }
    go('results')
  }
  function chooseBus(value: Bus) {
    setBus(value)
    setSeats([])
    setPeople({})
    setBoard(`${trip.from} Central Bus Stand`)
    setDrop(`${trip.to} Central Bus Stand`)
    go('details')
  }
  function confirm() {
    const booking = { id: `QB-${20531 + bookings.length}`, trip, bus, seats, board, drop, total: totals.total }
    setBookings(current => [booking, ...current])
    setLatest(booking)
    go('confirmation')
  }
  const checkout = ['details', 'seats', 'passengers', 'payment'] as const
  const step = checkout.findIndex(item => item === view)
  const activeBookings = bookings.filter(item => historyTab === 'upcoming' ? item.trip.date >= day() : item.trip.date < day())
  const bookedSeats = new Set(['A1', 'B3', 'C2', 'D4', 'F1', 'G3', ...bookings.filter(item => item.trip.from === trip.from && item.trip.to === trip.to && item.trip.date === trip.date && item.bus.name === bus.name).flatMap(item => item.seats)])
  const heading = (title: string, description: string, back?: View) => <div className="mb-6">
    {back && <button className="mb-3 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-brand" onClick={() => go(back)}><Icon name="back" size={17}/> Back</button>}
    <h1 className="text-3xl font-extrabold tracking-[-.04em] sm:text-4xl">{title}</h1><p className="mt-2 text-sm leading-6 text-muted sm:text-base">{description}</p>
  </div>
  const next = (text: string, action: () => void, disabled = false) => <button disabled={disabled} className={primary} onClick={action}>{text}<Icon name="arrow" size={17}/></button>

  return <div className="flex min-h-screen flex-col">
    <header className="border-b border-line bg-white">
      <div className="mx-auto flex min-h-[72px] max-w-[1232px] flex-wrap items-center justify-between gap-x-4 px-4 sm:px-8">
        <button className="flex min-h-12 items-center" aria-label="QuickBus welcome" onClick={() => go('welcome')}><Brand/></button>
        <nav aria-label="Main navigation" className="flex min-h-11 flex-wrap items-center gap-1 sm:gap-3">
          <button aria-current={view === 'home' ? 'page' : undefined} title="Book a bus" onClick={() => go('home')} className={`inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-lg px-2 text-sm font-bold sm:px-3 ${view === 'home' ? 'bg-blue-50 text-brand' : 'text-muted hover:bg-blue-50'}`}><Icon name="bus" size={18}/><span className="sr-only sm:not-sr-only">Book a bus</span></button>
          <button aria-current={view === 'bookings' ? 'page' : undefined} title="My Bookings" onClick={() => go('bookings')} className={`inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-lg px-2 text-sm font-bold sm:px-3 ${view === 'bookings' ? 'bg-blue-50 text-brand' : 'text-muted hover:bg-blue-50'}`}><Icon name="ticket" size={18}/><span className="sr-only sm:not-sr-only">My Bookings</span></button>
          <button aria-current={view === 'login' ? 'page' : undefined} title={signedIn ? 'Account' : 'Log in'} onClick={() => go('login')} className={`${secondary} min-w-11 px-2 sm:ml-2 sm:px-4`}><Icon name="user" size={17}/><span className="sr-only sm:not-sr-only">{signedIn ? 'Account' : 'Log in'}</span></button>
        </nav>
      </div>
    </header>

    <main ref={mainRef} tabIndex={-1} className={`mx-auto w-full flex-1 px-4 focus:outline-none sm:px-8 ${view === 'home' ? 'max-w-[1232px] pt-8 pb-12 sm:pt-9' : 'max-w-[920px] py-8 sm:py-12'}`}>
      {view === 'home' && <>
        <section className="relative isolate min-h-[450px] overflow-hidden rounded-[26px] bg-[linear-gradient(110deg,#1648c9_0%,#235bdd_53%,#477ef3_100%)] px-6 pt-8 text-white sm:min-h-[370px] sm:px-10 sm:pt-11 lg:min-h-[356px] lg:px-12">
          <div className="relative z-10 max-w-[485px]">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/35 bg-[#1647bd] px-3 py-1.5 text-xs font-bold tracking-[.12em]"><span className="size-2 rounded-full bg-[#ffa85d]"/> THE SMARTER WAY TO TRAVEL</span>
            <h1 className="mt-4 text-[43px] leading-[1.02] font-extrabold tracking-[-.055em] sm:text-[53px] lg:text-[64px]">Good trips<br/>start <span className="text-[#ffb879]">here.</span></h1>
            <p className="mt-4 max-w-[330px] text-sm leading-6 text-white sm:text-base">Find your bus, pick your seat, and get going. Your next journey is only a few taps away.</p>
          </div>
          <div className="pointer-events-none absolute right-[-4%] bottom-8 w-[104%] max-w-[640px] sm:right-[-6%] sm:bottom-8 sm:w-[65%] lg:right-[1%] lg:bottom-3 lg:w-[56%]"><Coach/></div>
        </section>

        <form onSubmit={search} className={`${card} relative z-10 mx-2 -mt-9 p-4 shadow-[0_9px_28px_#12337016] sm:mx-6 sm:p-6 lg:mx-8`}>
          <div className="mb-4 flex items-center gap-2"><span className="text-brand"><Icon name="bus" size={21}/></span><h2 className="text-lg font-extrabold tracking-[-.025em]">Find your bus</h2></div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-[2.35fr_1fr_.83fr_auto] lg:items-end">
            <div className="grid min-w-0 grid-cols-[1fr_auto_1fr] items-end gap-1.5 sm:col-span-2 lg:col-span-1">
              <Field title="From"><span className="relative block min-w-0"><span className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-brand"><Icon name="origin" size={17}/></span><select className={`${input} appearance-none pr-2 pl-9`} value={trip.from} onChange={e => patchTrip({ from: e.target.value })}>{cities.map(city => <option key={city}>{city}</option>)}</select></span></Field>
              <button type="button" aria-label="Swap departure and destination" title="Swap cities" onClick={() => patchTrip({ from: trip.to, to: trip.from })} className="mb-0.5 grid size-11 place-items-center rounded-full border border-line bg-blue-50 text-brand hover:bg-blue-100"><Icon name="swap" size={18}/></button>
              <Field title="To"><span className="relative block min-w-0"><span className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-[#b5480b]"><Icon name="pin" size={17}/></span><select className={`${input} appearance-none pr-2 pl-9`} value={trip.to} onChange={e => patchTrip({ to: e.target.value })}>{cities.map(city => <option key={city}>{city}</option>)}</select></span></Field>
            </div>
            <Field title="Journey date"><input type="date" required min={day()} className={input} value={trip.date} onChange={e => patchTrip({ date: e.target.value })}/></Field>
            <Field title="Passengers"><select className={input} value={trip.count} onChange={e => patchTrip({ count: +e.target.value })}>{[1, 2, 3, 4, 5, 6].map(count => <option key={count} value={count}>{count} {count === 1 ? 'Passenger' : 'Passengers'}</option>)}</select></Field>
            <button className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#ff943e] px-5 text-sm font-extrabold whitespace-nowrap text-[#281708] hover:bg-[#ffab67] sm:col-span-2 lg:col-span-1"><Icon name="search" size={19}/> Search Buses</button>
          </div>
          {error && <p role="alert" className="mt-3 text-sm font-semibold text-red-700">{error}</p>}
        </form>

        <section className="mt-9 sm:mt-10">
          <div className="mb-4"><h2 className="text-[27px] font-extrabold tracking-[-.045em]">Popular routes</h2><p className="mt-1 text-sm text-muted">A few favorite journeys to get you moving.</p></div>
          <div className="grid gap-3 md:grid-cols-3 md:gap-4">
            {routes.map((route, index) => <button key={route.from} onClick={() => { patchTrip({ from: route.from, to: route.to, date: trip.date || day(1) }); go('results') }} className={`${card} group flex min-h-[96px] items-center gap-3 p-4 text-left hover:border-blue-300 sm:gap-4`}>
              <span className={`grid size-[54px] shrink-0 place-items-center rounded-[13px] ${route.tone}`}><Landmark index={index}/></span>
              <span className="min-w-0 flex-1"><strong className="block text-[15px] font-extrabold tracking-tight"><RouteName trip={{ ...trip, ...route }}/></strong><span className="mt-1 block text-sm text-muted">Explore buses</span></span>
              <span className="grid size-8 shrink-0 place-items-center rounded-full bg-blue-50 text-brand group-hover:bg-blue-100"><Icon name="arrow" size={16}/></span>
            </button>)}
          </div>
        </section>
        <section aria-label="Booking benefits" className="mt-7 grid gap-4 rounded-[19px] border border-[#dce7fa] bg-[#edf4ff] p-5 sm:grid-cols-3 sm:gap-3">
          {[['shield', 'Secure by design', 'Your booking stays protected'], ['bolt', 'Instant confirmation', 'Get your ticket right away'], ['seat', 'Your seat, your choice', 'Pick where you want to sit']].map(([icon, title, text]) => <div key={title} className="flex items-center gap-3 sm:justify-center"><span className="grid size-10 shrink-0 place-items-center rounded-xl bg-white text-brand"><Icon name={icon} size={19}/></span><div><p className="text-sm font-extrabold">{title}</p><p className="mt-0.5 text-sm text-muted">{text}</p></div></div>)}
        </section>
      </>}

      {view === 'welcome' && <section className="overflow-hidden rounded-[26px] bg-[linear-gradient(120deg,#1544c5,#407bf0)] px-6 py-9 text-center text-white sm:px-10">
        <span className="inline-grid size-16 place-items-center rounded-2xl bg-white text-brand"><Icon name="bus" size={35}/></span>
        <h1 className="mt-5 text-4xl font-extrabold tracking-tight">Welcome to QuickBus.</h1>
        <p className="mt-3">A better bus journey starts with a seat you choose.</p>
        <div className="mx-auto max-w-[425px]"><Coach/></div>
        <div className="flex flex-wrap justify-center gap-3"><button className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-[#ff943e] px-5 text-sm font-extrabold text-[#281708]" onClick={() => go('login')}>Get started <Icon name="arrow" size={17}/></button><button className={secondary} onClick={() => go('home')}>Browse buses</button></div>
      </section>}

      {view === 'login' && <section className={`${card} mx-auto max-w-[470px] p-5 sm:p-8`}>
        {heading(signedIn ? 'Your account' : mode === 'login' ? 'Welcome back' : 'Create an account', signedIn ? 'You’re signed in for this preview session.' : 'Try QuickBus with demo details. No real account is created.')}
        {signedIn ? <div className="grid gap-4"><p className="break-words font-semibold">{email}</p><button className={primary} onClick={() => go('home')}>Book a bus</button><button className={secondary} onClick={() => { setSignedIn(false); setEmail(''); setPhone(''); setMode('login') }}>Log out</button></div> :
          <form key={mode} className="grid gap-4" onSubmit={event => { event.preventDefault(); setSignedIn(true); go('home') }}>
            <Field title="Email address"><input className={input} type="email" value={email} onChange={e => setEmail(e.target.value)} required placeholder="you@example.com"/></Field>
            <Field title="Phone number"><input className={input} type="tel" value={phone} onChange={e => setPhone(e.target.value)} required pattern="\+?[0-9]{7,15}" title="Enter 7 to 15 digits, optionally starting with +" placeholder="Enter phone number"/></Field>
            <Field title="Password"><input className={input} type="password" minLength={6} required placeholder="At least 6 characters"/></Field>
            <button className={primary}>{mode === 'login' ? 'Log in' : 'Sign up'}<Icon name="arrow" size={17}/></button>
            <button type="button" className="min-h-11 text-sm font-bold text-brand" onClick={() => setMode(mode === 'login' ? 'signup' : 'login')}>{mode === 'login' ? 'New to QuickBus? Sign up' : 'Already have an account? Log in'}</button>
          </form>}
      </section>}

      {view === 'results' && <>
        {heading('Available buses', `${trip.from} to ${trip.to} · ${niceDay(trip.date)} · ${trip.count} ${trip.count === 1 ? 'passenger' : 'passengers'}`, 'home')}
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3"><p className="text-sm font-bold text-muted">{buses.length} buses found</p><label className="flex items-center gap-2 text-sm font-semibold text-muted">Sort by <select className={`${input} w-auto`} value={sort} onChange={e => setSort(e.target.value)}><option value="recommended">Recommended</option><option value="price">Lowest price</option><option value="rating">Highest rating</option><option value="departure">Earliest departure</option></select></label></div>
        <div className="grid gap-4">{[...buses].sort((a, b) => sort === 'price' ? a.price - b.price : sort === 'rating' ? +b.rating - +a.rating : sort === 'departure' ? a.depart.localeCompare(b.depart) : 0).map(item => <article key={item.name} className={`${card} grid gap-4 p-5 sm:grid-cols-[1fr_1.15fr_auto] sm:items-center`}>
          <div><h2 className="text-lg font-extrabold">{item.name}</h2><p className="mt-1 text-sm text-muted">{item.type}</p><span className="mt-2 inline-flex items-center gap-1 rounded-lg bg-green-50 px-2 py-1 text-xs font-bold text-green-800"><Icon name="star" size={13}/>{item.rating}</span></div>
          <div className="flex flex-wrap items-center gap-3"><strong>{item.depart}</strong><span className="inline-flex items-center gap-1 text-sm text-muted"><Icon name="clock" size={15}/>{item.duration}</span><strong>{item.arrive} {item.overnight && <span className="text-xs text-muted">+1 day</span>}</strong></div>
          <div className="flex flex-wrap items-center justify-between gap-3 sm:grid sm:justify-items-end"><p><strong className="text-xl">{money(item.price)}</strong> <span className="text-sm text-muted">/ seat</span></p><button className={primary} onClick={() => chooseBus(item)}>View bus <Icon name="arrow" size={16}/></button></div>
        </article>)}</div>
      </>}

      {step >= 0 && <ol aria-label="Booking progress" className="mb-5 grid grid-cols-2 gap-2 sm:grid-cols-4">{['Bus details', 'Seats', 'Passengers', 'Payment'].map((title, i) => <li key={title} aria-current={i === step ? 'step' : undefined} className={`flex items-center gap-2 rounded-xl border px-2.5 py-2 text-sm font-bold sm:px-3 ${i === step ? 'border-blue-200 bg-blue-100 text-brand' : 'border-line bg-white text-muted'}`}><span className="grid size-6 shrink-0 place-items-center rounded-full bg-white text-xs">{i < step ? <Icon name="check" size={13}/> : i + 1}</span>{title}</li>)}</ol>}

      {view === 'details' && <>
        {heading(bus.name, `${bus.type} · ${trip.from} to ${trip.to} · ${niceDay(trip.date)}`, 'results')}
        <section className={`${card} grid gap-5 p-5 sm:p-6`}>
          <div className="flex flex-wrap items-center gap-3"><strong>{bus.depart}</strong><span className="inline-flex items-center gap-1 rounded-full bg-blue-50 px-3 py-1 text-sm text-brand"><Icon name="clock" size={15}/>{bus.duration}</span><strong>{bus.arrive}{bus.overnight ? ' (+1 day)' : ''}</strong><span className="ml-auto inline-flex items-center gap-1 text-sm font-bold text-green-800"><Icon name="star" size={16}/>{bus.rating}</span></div>
          <div className="border-y border-line py-4"><h2 className="font-extrabold">Amenities</h2><div className="mt-3 flex flex-wrap gap-2">{[['snow','Air conditioning'], ['wifi','Wi-Fi'], ['bolt','Charging ports'], ['seat','Reclining seats']].map(([icon, text]) => <span key={text} className="inline-flex items-center gap-2 rounded-lg bg-blue-50 px-3 py-2 text-sm font-semibold text-brand"><Icon name={icon} size={17}/>{text}</span>)}</div></div>
          <div className="grid gap-4 sm:grid-cols-2"><Field title="Boarding point"><select className={input} value={board} onChange={e => setBoard(e.target.value)}><option>{trip.from} Central Bus Stand</option><option>{trip.from} Railway Station</option></select></Field><Field title="Dropping point"><select className={input} value={drop} onChange={e => setDrop(e.target.value)}><option>{trip.to} Central Bus Stand</option><option>{trip.to} Railway Station</option></select></Field></div>
          <div className="flex flex-wrap items-center justify-between gap-3"><p><strong className="text-xl">{money(bus.price)}</strong> <span className="text-sm text-muted">/ seat</span></p>{next('Book Seats', () => go('seats'))}</div>
        </section>
      </>}

      {view === 'seats' && <>
        {heading('Choose your seats', `Select ${trip.count} ${trip.count === 1 ? 'seat' : 'seats'} for ${bus.name}.`, 'details')}
        <div className="grid items-start gap-4 sm:grid-cols-[1fr_.85fr]">
          <section className={`${card} p-4 sm:p-6`} aria-label="Bus seating layout">
            <div className="mx-auto max-w-[290px] rounded-[22px] border border-line bg-[#f5f8ff] p-3 sm:p-4">
              <p className="mb-3 border-b border-line pb-3 text-right text-sm font-semibold text-muted">Front / Driver</p>
              <div className="grid gap-2">{'ABCDEFG'.split('').map(row => <div key={row} className="grid grid-cols-[1fr_1fr_10px_1fr_1fr] gap-1.5 sm:gap-2">{[1, 2, 0, 3, 4].map(col => {
                if (!col) return <span key="aisle" aria-hidden="true"/>
                const name = `${row}${col}`, booked = bookedSeats.has(name), selected = seats.includes(name)
                return <button key={name} disabled={booked} aria-label={`${name}${booked ? ', booked' : ''}`} aria-pressed={selected} onClick={() => {
                  if (selected) { setSeats(seats.filter(item => item !== name)); setError('') }
                  else if (seats.length < trip.count) { setSeats([...seats, name]); setError('') }
                  else setError('Deselect a seat before choosing a different one.')
                }} className={`grid min-h-11 min-w-0 place-items-center rounded-lg border text-sm font-bold ${booked ? 'border-slate-200 bg-slate-200 text-slate-600' : selected ? 'border-brand bg-brand text-white' : 'border-blue-200 bg-white text-brand hover:bg-blue-50'}`}>{name}</button>
              })}</div>)}</div>
            </div>
            <div className="mt-4 flex flex-wrap justify-center gap-3 text-sm text-muted">{[['bg-white border-blue-200','Available'], ['bg-brand border-brand','Selected'], ['bg-slate-200 border-slate-200','Booked']].map(([color, name]) => <span key={name} className="inline-flex items-center gap-1.5"><span className={`size-3.5 rounded border ${color}`}/>{name}</span>)}</div>
          </section>
          <aside className={`${card} grid gap-4 p-5`}><h2 className="text-lg font-extrabold">Your selection</h2><p aria-live="polite" className="text-sm text-muted">{seats.length} of {trip.count} selected{seats.length ? ` · ${seats.join(', ')}` : ''}</p>{error && <p role="alert" className="text-sm font-semibold text-red-700">{error}</p>}<p className="flex justify-between gap-2 border-t border-line pt-4 text-sm">Seat fare <strong>{money(totals.base)}</strong></p>{next('Continue to passenger details', () => go('passengers'), seats.length !== trip.count)}</aside>
        </div>
      </>}

      {view === 'passengers' && <>
        {heading('Passenger details', 'Enter the details for each traveler and a contact for your ticket.', 'seats')}
        <form className="grid gap-4" onSubmit={e => { e.preventDefault(); go('payment') }}>
          {seats.map((seat, index) => {
            const person = people[seat] ?? { name: '', age: '', gender: '' }
            const update = (value: Partial<typeof person>) => setPeople(current => ({ ...current, [seat]: { ...person, ...value } }))
            return <section key={seat} className={`${card} p-5`}><h2 className="mb-4 font-extrabold">Passenger {index + 1} · Seat {seat}</h2><div className="grid gap-4 sm:grid-cols-[2fr_1fr_1.5fr]"><Field title="Full name"><input className={input} required autoComplete="name" value={person.name} onChange={e => update({ name: e.target.value })}/></Field><Field title="Age"><input className={input} type="number" min="1" max="120" required value={person.age} onChange={e => update({ age: e.target.value })}/></Field><Field title="Gender"><select className={input} required value={person.gender} onChange={e => update({ gender: e.target.value })}><option value="">Select gender</option><option>Woman</option><option>Man</option><option>Non-binary</option><option>Prefer not to say</option></select></Field></div></section>
          })}
          <section className={`${card} p-5`}><h2 className="mb-4 font-extrabold">Contact information</h2><div className="grid gap-4 sm:grid-cols-2"><Field title="Email address"><input className={input} type="email" required value={email} onChange={e => setEmail(e.target.value)}/></Field><Field title="Phone number"><input className={input} type="tel" required value={phone} onChange={e => setPhone(e.target.value)} pattern="\+?[0-9]{7,15}" title="Enter 7 to 15 digits, optionally starting with +"/></Field></div></section>
          <button className={`${primary} sm:justify-self-end`}>Continue to Payment <Icon name="arrow" size={17}/></button>
        </form>
      </>}

      {view === 'payment' && <>
        {heading('Payment', 'Review your fare and choose a simulated payment method.', 'passengers')}
        <div className="grid items-start gap-4 sm:grid-cols-[1.1fr_1fr]">
          <fieldset className={`${card} grid gap-3 p-5`}><legend className="sr-only">Payment method</legend><h2 className="text-lg font-extrabold">Payment method</h2>{[['UPI','bolt'], ['Card','card'], ['Net banking','bank']].map(([name, icon]) => <label key={name} className={`flex min-h-12 cursor-pointer items-center gap-3 rounded-xl border px-3 text-sm font-bold ${method === name ? 'border-blue-300 bg-blue-50 text-brand' : 'border-line'}`}><input type="radio" name="payment" className="accent-brand" checked={method === name} onChange={() => setMethod(name)}/><Icon name={icon} size={18}/>{name}</label>)}<p className="text-sm text-muted">Demo only. No payment details are required or charged.</p></fieldset>
          <section className={`${card} grid gap-3 p-5`}><h2 className="text-lg font-extrabold">Fare summary</h2><p className="text-sm text-muted"><RouteName trip={trip}/> · Seats {seats.join(', ')}</p><dl className="grid gap-3 text-sm"><div className="flex justify-between gap-2"><dt>Ticket price × {trip.count}</dt><dd>{money(totals.base)}</dd></div><div className="flex justify-between gap-2"><dt>Taxes (5%)</dt><dd>{money(totals.tax)}</dd></div><div className="flex justify-between gap-2 border-t border-line pt-3 text-lg font-extrabold"><dt>Total</dt><dd>{money(totals.total)}</dd></div></dl>{next('Confirm Booking', confirm)}</section>
        </div>
      </>}

      {view === 'confirmation' && latest && <section className="mx-auto grid max-w-[660px] gap-5"><div className="rounded-[22px] border border-green-200 bg-green-50 p-6 text-center"><span className="mx-auto grid size-12 place-items-center rounded-full bg-green-800 text-white"><Icon name="check" size={25}/></span><h1 className="mt-3 text-3xl font-extrabold tracking-tight">Booking confirmed!</h1><p className="mt-2 text-sm text-muted">Your demo ticket is ready. No payment was charged.</p></div><BookingInfo booking={latest}/><div className="flex flex-wrap gap-3">{next('My Bookings', () => { setHistoryTab('upcoming'); go('bookings') })}<button className={secondary} onClick={() => go('home')}>Back to home</button></div></section>}

      {view === 'bookings' && <>
        {heading('My Bookings', 'See your upcoming trips and previous bookings in this preview session.', 'home')}
        <div role="group" aria-label="Booking history filters" className="mb-5 inline-flex gap-1 rounded-xl border border-line bg-white p-1">{(['upcoming','previous'] as const).map(tab => <button key={tab} aria-pressed={historyTab === tab} className={`min-h-11 rounded-lg px-4 text-sm font-bold capitalize ${historyTab === tab ? 'bg-brand text-white' : 'text-muted hover:bg-blue-50'}`} onClick={() => setHistoryTab(tab)}>{tab}</button>)}</div>
        <div className="grid gap-4">{activeBookings.length ? activeBookings.map(booking => <BookingInfo key={booking.id} booking={booking}/>) : <div className={`${card} grid justify-items-center gap-3 p-8 text-center`}><span className="grid size-12 place-items-center rounded-xl bg-blue-50 text-brand"><Icon name="ticket" size={24}/></span><h2 className="text-lg font-extrabold">No {historyTab} bookings</h2><p className="text-sm text-muted">When you book a trip, your ticket will appear here.</p>{next('Find a bus', () => go('home'))}</div>}</div>
      </>}
    </main>
    <footer className="border-t border-line bg-white"><div className="mx-auto flex max-w-[1232px] flex-wrap items-center justify-between gap-2 px-4 py-5 text-sm text-muted sm:px-8"><span className="font-bold text-ink">QuickBus</span><span>Booking prototype · Simulated trips and payments</span></div></footer>
  </div>
}
