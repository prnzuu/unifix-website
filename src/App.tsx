import { useEffect, useMemo, useRef, useState } from 'react'
import {
  Bell, CalendarDays, Check, ChevronDown, ChevronRight, CircleHelp,
  Clock3, Grid2X2, HeartHandshake, Home, IndianRupee, LayoutDashboard,
  MapPin, Menu, Search, ShieldCheck, Star, Upload,
  UserRound, Users, Video, WalletCards, X, Zap, Wrench, Droplets,
  Hammer, Paintbrush, Wind, BriefcaseBusiness, ArrowLeft,
  BadgeCheck, CircleCheck, Navigation, LogOut,
  BarChart3, ClipboardList, UserCheck, AlertTriangle
} from 'lucide-react'
import './App.css'

type Role = 'customer' | 'worker' | 'admin'
type View = 'landing' | Role

type Worker = {
  name: string
  skill: string
  rating: number
  jobs: number
  distance: number
  arrival: string
  price: number
  experience: string
  image: string
  verified: boolean
}

type DemoBooking = {
  id: string
  service: string
  title: string
  description: string
  urgency: string
  worker: Worker
  status: string
  payment: string
  rating?: number
  dispute?: string
  evidence?: string
  attachmentNames?: string[]
  simulationStartedAt?: number
}

type DemoOpportunity = {
  id: string
  service: string
  title: string
  description: string
  appointment: string
  location: string
  distance: string
  responseTime: string
  estimate: number
  attachments: number
}

const workers: Worker[] = [
  { name: 'Ramesh Kumar', skill: 'Electrician', rating: 4.8, jobs: 120, distance: 1.8, arrival: '18 min', price: 649, experience: '7 yrs', image: 'https://images.unsplash.com/photo-1621905252507-b35492cc74b4?auto=format&fit=crop&w=300&q=80', verified: true },
  { name: 'Suresh Patil', skill: 'Plumber', rating: 4.6, jobs: 85, distance: 2.4, arrival: '24 min', price: 799, experience: '6 yrs', image: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=300&q=80', verified: true },
  { name: 'Amit Sharma', skill: 'Carpenter', rating: 4.9, jobs: 110, distance: 1.2, arrival: '30 min', price: 899, experience: '9 yrs', image: 'https://images.unsplash.com/photo-1586864387967-d02ef85d93e8?auto=format&fit=crop&w=300&q=80', verified: true },
  { name: 'Ravi Gowda', skill: 'Electrician', rating: 4.7, jobs: 95, distance: 3.1, arrival: '35 min', price: 599, experience: '5 yrs', image: 'https://images.unsplash.com/photo-1560253023-3ec5d502959f?auto=format&fit=crop&w=300&q=80', verified: true },
  { name: 'Lakshmi Devi', skill: 'Home Cleaning', rating: 4.9, jobs: 138, distance: 2.2, arrival: '26 min', price: 549, experience: '8 yrs', image: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=300&q=80', verified: true },
  { name: 'Imran Ali', skill: 'Appliance Repair', rating: 4.7, jobs: 76, distance: 2.7, arrival: '32 min', price: 749, experience: '5 yrs', image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=300&q=80', verified: true },
  { name: 'Naveen Raj', skill: 'Painting', rating: 4.8, jobs: 91, distance: 3.4, arrival: '40 min', price: 999, experience: '7 yrs', image: 'https://images.unsplash.com/photo-1562259929-b4e1fd3aef09?auto=format&fit=crop&w=300&q=80', verified: true },
]

const demoOpportunities: DemoOpportunity[] = [
  {
    id: 'switchboard-repair',
    service: 'Electrician',
    title: 'Main switchboard keeps tripping',
    description: 'Inspect the switchboard and identify why the breakers keep tripping.',
    appointment: 'Today · Priority',
    location: 'Indiranagar',
    distance: '2.1 km',
    responseTime: '8 min to respond',
    estimate: 650,
    attachments: 2,
  },
  {
    id: 'ceiling-fan-installation',
    service: 'Electrician',
    title: 'Install a new ceiling fan',
    description: 'Replace an existing fan and check the wiring for safety.',
    appointment: 'Tomorrow · 10:00–12:00',
    location: 'Domlur',
    distance: '3.4 km',
    responseTime: '2 hr to respond',
    estimate: 1250,
    attachments: 0,
  },
]

const trackingRoute = [
  { x: 30, y: 180 },
  { x: 55, y: 180 },
  { x: 55, y: 108 },
  { x: 135, y: 108 },
  { x: 135, y: 40 },
  { x: 240, y: 40 },
  { x: 270, y: 40 },
]

const demoJobStages = [
  { status: 'On the way', elapsedSeconds: 0 },
  { status: 'Arrived', elapsedSeconds: 7 },
  { status: 'Inspection completed', elapsedSeconds: 12 },
  { status: 'Work in progress', elapsedSeconds: 18 },
  { status: 'Completed', elapsedSeconds: 30 },
] as const

const isDemoJobStatus = (status: string) => demoJobStages.some((stage) => stage.status === status)

const getTimeGreeting = () => {
  const hour = new Date().getHours()
  if (hour < 12) return 'Good morning'
  if (hour < 17) return 'Good afternoon'
  if (hour < 21) return 'Good evening'
  return 'Good night'
}

const getFirstName = (fullName: string) => fullName.trim().split(/\s+/)[0] || 'Prince'

const getStoredUserName = () => {
  const savedName = localStorage.getItem('unifix-name')?.trim()
  if (!savedName || /^priya(?:\s|$)/i.test(savedName) || /^prince$/i.test(savedName)) {
    localStorage.setItem('unifix-name', 'Prince Sah')
    return 'Prince Sah'
  }
  return savedName
}

const services = [
  { name: 'Electrician', icon: Zap, count: '24 pros nearby', color: '#FFF4CC', image: 'https://images.unsplash.com/photo-1621905252507-b35492cc74b4?auto=format&fit=crop&w=700&q=82' },
  { name: 'Plumber', icon: Droplets, count: '18 pros nearby', color: '#DDEEFF', image: 'https://images.unsplash.com/photo-1581244277943-fe4a9c777189?auto=format&fit=crop&w=700&q=82' },
  { name: 'Carpenter', icon: Hammer, count: '12 pros nearby', color: '#F3E7D7', image: 'https://images.unsplash.com/photo-1452860606245-08befc0ff44b?auto=format&fit=crop&w=700&q=82' },
  { name: 'Home Cleaning', icon: Wind, count: '32 pros nearby', color: '#DFF3E8', image: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=700&q=82' },
  { name: 'Painting', icon: Paintbrush, count: '15 pros nearby', color: '#EEE5FF', image: 'https://images.unsplash.com/photo-1562259929-b4e1fd3aef09?auto=format&fit=crop&w=700&q=82' },
  { name: 'Appliance Repair', icon: Wrench, count: '21 pros nearby', color: '#FFE3D8', image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=700&q=82' },
]

function Logo({ light = false }: { light?: boolean }) {
  return <button className={`logo ${light ? 'logo-light' : ''}`} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
    <span className="logo-mark"><Wrench size={20} strokeWidth={2.5} /></span>
    <span>UNIFIX</span>
  </button>
}

function App() {
  const [view, setView] = useState<View>(() => {
    const saved = localStorage.getItem('unifix-view')
    return saved === 'customer' || saved === 'worker' || saved === 'admin' ? saved : 'landing'
  })
  const [loginOpen, setLoginOpen] = useState(false)
  const [signedInName, setSignedInName] = useState(getStoredUserName)
  const [bookingOpen, setBookingOpen] = useState(false)
  const [mobileNav, setMobileNav] = useState(false)
  const [selectedService, setSelectedService] = useState('Electrician')
  const [bookingStep, setBookingStep] = useState(1)
  const [sort, setSort] = useState('Recommended')
  const [selectedWorker, setSelectedWorker] = useState<string | null>(null)
  const [notice, setNotice] = useState('')
  const [booking, setBooking] = useState<DemoBooking | null>(() => {
    const saved = localStorage.getItem('unifix-booking')
    return saved ? JSON.parse(saved) as DemoBooking : null
  })
  const [info, setInfo] = useState('')

  const changeView = (next: View) => {
    setView(next)
    localStorage.setItem('unifix-view', next)
    setMobileNav(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const openBooking = (service = 'Electrician', scheduled = false) => {
    setSelectedService(service)
    setBookingStep(1)
    setSelectedWorker(null)
    setBookingOpen(true)
    setBookingScheduled(scheduled)
  }
  const [bookingScheduled, setBookingScheduled] = useState(false)

  const sortedWorkers = useMemo(() => {
    const list = workers.filter((worker) => worker.skill === selectedService)
    if (sort === 'Lowest price') return list.sort((a, b) => a.price - b.price)
    if (sort === 'Nearest') return list.sort((a, b) => a.distance - b.distance)
    if (sort === 'Highest rated') return list.sort((a, b) => b.rating - a.rating)
    if (sort === 'Earliest arrival') return list.sort((a, b) => parseInt(a.arrival) - parseInt(b.arrival))
    return list
  }, [sort, selectedService])

  const confirmWorker = (name: string | null) => {
    setSelectedWorker(name)
  }

  const updateBooking = (updates: Partial<DemoBooking>) => {
    setBooking((current) => {
      if (!current) return current
      const next = { ...current, ...updates }
      localStorage.setItem('unifix-booking', JSON.stringify(next))
      return next
    })
  }

  useEffect(() => {
    if (!booking || booking.status === 'Completed' || booking.status === 'Confirmed complete' || booking.status === 'Dispute under review') return
    if (booking.status !== 'Accepted' && !isDemoJobStatus(booking.status)) return
    const currentStage = demoJobStages.find((stage) => stage.status === booking.status)
    const simulationStartedAt = booking.simulationStartedAt ?? Date.now() - (currentStage?.elapsedSeconds ?? 0) * 1000
    const initialStatus = booking.status === 'Accepted' ? 'On the way' : booking.status

    const syncDemoStatus = () => {
      const elapsedSeconds = (Date.now() - simulationStartedAt) / 1000
      const nextStage = [...demoJobStages].reverse().find((stage) => elapsedSeconds >= stage.elapsedSeconds)
      const nextStatus = nextStage?.status ?? initialStatus
      setBooking((current) => {
        if (!current || current.id !== booking.id || (current.simulationStartedAt && current.simulationStartedAt !== simulationStartedAt)) return current
        if (current.simulationStartedAt === simulationStartedAt && current.status === nextStatus) return current
        const next = { ...current, status: nextStatus, simulationStartedAt }
        localStorage.setItem('unifix-booking', JSON.stringify(next))
        return next
      })
    }

    const timer = window.setInterval(syncDemoStatus, 250)
    return () => window.clearInterval(timer)
  }, [booking])

  const completeBooking = (worker: Worker, details: { title: string, description: string, urgency: string, attachmentNames: string[] }) => {
    const next: DemoBooking = {
      id: `UF-${Date.now().toString().slice(-6)}`,
      service: selectedService,
      title: details.title,
      description: details.description,
      urgency: details.urgency,
      worker,
      status: 'On the way',
      payment: 'Payment pending',
      attachmentNames: details.attachmentNames,
      simulationStartedAt: Date.now(),
    }
    localStorage.setItem('unifix-booking', JSON.stringify(next))
    setBooking(next)
    setBookingOpen(false)
    changeView('customer')
  }

  const bookingDialog = bookingOpen ? <BookingModal
    step={bookingStep}
    setStep={setBookingStep}
    service={selectedService}
    setService={setSelectedService}
    scheduled={bookingScheduled}
    workers={sortedWorkers}
    sort={sort}
    setSort={setSort}
    selectedWorker={selectedWorker}
    confirmWorker={confirmWorker}
    onClose={() => setBookingOpen(false)}
    onCustomer={completeBooking}
  /> : null

  if (view !== 'landing') {
    return (
      <>
        <Dashboard
          role={view}
          onExit={() => changeView('landing')}
          openBooking={openBooking}
          notice={notice}
          setNotice={setNotice}
          booking={booking}
          updateBooking={updateBooking}
          signedInName={signedInName}
        />
        {bookingDialog}
        {info && <InfoModal message={info} onClose={() => setInfo('')} />}
      </>
    )
  }

  return (
    <div className="site">
      <header className="nav">
        <div className="nav-inner">
          <Logo />
          <nav className={mobileNav ? 'nav-links open' : 'nav-links'}>
            <button className="active" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>Home</button>
            <button onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}>Services</button>
            <button onClick={() => document.getElementById('how')?.scrollIntoView({ behavior: 'smooth' })}>How It Works</button>
            <button onClick={() => setLoginOpen(true)}>Become a Worker</button>
            <button onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}>About Us</button>
          </nav>
          <div className="nav-actions">
            <button className="text-button" onClick={() => setLoginOpen(true)}>Log in</button>
            <button className="primary small" onClick={() => openBooking()}>Book a Service</button>
            <button className="menu-button" onClick={() => setMobileNav(!mobileNav)} aria-label="Toggle navigation">
              {mobileNav ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </header>

      <main>
        <section className="hero-section">
          <div className="hero-grid">
            <div className="hero-copy">
              <div className="trust-line"><ShieldCheck size={17} /> Trusted by 12,000+ homes in Bengaluru</div>
              <h1>Skilled hands.<br /><span>Trusted help.</span><br />Right around you.</h1>
              <p>Find verified local professionals for everyday household needs. Compare prices, choose your worker and get the job done.</p>
              <div className="hero-actions">
                <button className="primary hero-primary" onClick={() => openBooking()}><Zap size={19} /> Book a Service</button>
                <button className="secondary" onClick={() => setLoginOpen(true)}>Become a Worker <ChevronRight size={17} /></button>
              </div>
              <div className="hero-proof">
                <div className="avatars">
                  <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=80&q=80" alt="" />
                  <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=80&q=80" alt="" />
                  <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=80&q=80" alt="" />
                </div>
                <div><strong>4.8 <Star size={14} fill="currentColor" /></strong><span>average customer rating</span></div>
              </div>
            </div>
            <div className="hero-visual">
              <div className="yellow-orbit" />
              <img className="worker-photo" src="https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=900&q=86" alt="A professional worker in a customer's home" />
              <div className="floating-card booking-card">
                <div className="floating-icon"><CircleCheck size={20} /></div>
                <div><span>Job confirmed</span><strong>Arriving in 18 min</strong></div>
              </div>
              <div className="floating-card worker-card">
                <img src={workers[0].image} alt="Ramesh Kumar" />
                <div><strong>Ramesh Kumar</strong><span><Star size={12} fill="#FFC83D" /> 4.8 · Electrician</span></div>
              </div>
            </div>
          </div>
        </section>

        <section className="service-section" id="services">
          <div className="section-heading">
            <div><span className="eyebrow">WHAT DO YOU NEED HELP WITH?</span><h2>Popular services</h2></div>
            <button className="view-all" onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}>View all services <ChevronRight size={17} /></button>
          </div>
          <div className="service-grid">
            {services.map((service) => {
              const Icon = service.icon
              return <button className="service-card" key={service.name} onClick={() => openBooking(service.name)}>
                <div className="service-image" style={{ backgroundImage: `linear-gradient(180deg, transparent 45%, rgba(15,35,58,.72)), url(${service.image})` }}>
                  <div className="service-icon" style={{ background: service.color }}><Icon size={21} /></div>
                </div>
                <div className="service-info"><strong>{service.name}</strong><span>{service.count}</span></div>
              </button>
            })}
          </div>
        </section>

        <section className="booking-modes" id="how">
          <div className="mode-card priority">
            <div className="mode-icon"><Zap size={24} /></div>
            <div><span>NEED HELP NOW?</span><h3>Priority Service</h3><p>Get a verified professional within 2–3 hours.</p></div>
            <button onClick={() => openBooking()}>Find a pro <ChevronRight size={17} /></button>
          </div>
          <div className="mode-card scheduled">
            <div className="mode-icon"><CalendarDays size={24} /></div>
            <div><span>PLAN AHEAD</span><h3>Scheduled Service</h3><p>Choose a convenient date and time.</p></div>
            <button onClick={() => openBooking('Electrician', true)}>Schedule a booking <ChevronRight size={17} /></button>
          </div>
        </section>

        <section className="why-section" id="about">
          <div className="why-heading"><span className="eyebrow">WHY UNIFIX</span><h2>One connection.<br />Complete peace of mind.</h2></div>
          <div className="why-grid">
            <div><span className="why-number">01</span><ShieldCheck /><h3>Verified professionals</h3><p>Identity and skill checks reviewed by our team.</p></div>
            <div><span className="why-number">02</span><IndianRupee /><h3>Transparent pricing</h3><p>Compare independent quotes before you choose.</p></div>
            <div><span className="why-number">03</span><HeartHandshake /><h3>Local & reliable</h3><p>Skilled neighbours, available around you.</p></div>
          </div>
        </section>
      </main>

      <footer>
        <div className="footer-brand"><Logo light /><p>Respect for every skill. Reliable help for every home.</p></div>
        <div><strong>Company</strong><button onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}>About us</button><button onClick={() => setInfo('Careers at UNIFIX — join us in building more earning opportunities for skilled professionals.')}>Careers</button><button onClick={() => setInfo('Contact UNIFIX demo support at hello@unifix.demo.')}>Contact</button></div>
        <div><strong>Support</strong><button onClick={() => setInfo('Help centre: use Book a Service to request help, compare worker quotations, and track your booking.')}>Help centre</button><button onClick={() => setInfo('Safety: worker identity and credentials are reviewed in this prototype. Demo data is illustrative and not real-world verified.')}>Safety</button><button onClick={() => setInfo('Privacy & terms: this local prototype stores demo booking data in your browser only.')}>Terms & Privacy</button></div>
        <div className="footer-city"><MapPin size={17} /> Bengaluru, Karnataka</div>
      </footer>

      {loginOpen && <LoginModal onClose={() => setLoginOpen(false)} onLogin={(role, name) => { setSignedInName(name); localStorage.setItem('unifix-name', name); setLoginOpen(false); changeView(role) }} />}
      {info && <InfoModal message={info} onClose={() => setInfo('')} />}
      {bookingDialog}
    </div>
  )
}

function LoginModal({ onClose, onLogin }: { onClose: () => void, onLogin: (role: Role, name: string) => void }) {
  const [role, setRole] = useState<Role>('customer')
  const [name, setName] = useState(getStoredUserName)
  return <div className="modal-backdrop" onMouseDown={onClose}>
    <div className="login-modal" onMouseDown={(e) => e.stopPropagation()}>
      <button className="modal-close" onClick={onClose}><X size={19} /></button>
      <div className="login-brand"><Logo /></div>
      <h2>Welcome to UNIFIX</h2>
      <p>Choose how you would like to continue.</p>
      <div className="role-options">
        {(['customer', 'worker', 'admin'] as Role[]).map((item) => <button key={item} className={role === item ? 'selected' : ''} onClick={() => setRole(item)}>
          {item === 'customer' ? <Home /> : item === 'worker' ? <BriefcaseBusiness /> : <ShieldCheck />}
          <span>{item === 'customer' ? 'Customer' : item === 'worker' ? 'Service Professional' : 'Admin'}</span>
        </button>)}
      </div>
      <label>Name<input value={name} onChange={(event) => setName(event.target.value)} /></label>
      <label>Email address<input defaultValue={role === 'admin' ? 'admin@unifix.demo' : 'princesah@example.com'} /></label>
      <label>Password<input type="password" defaultValue="password" /></label>
      <button className="primary login-submit" disabled={!name.trim()} onClick={() => onLogin(role, name.trim())}>Continue <ChevronRight size={17} /></button>
      <span className="demo-note">Demo login — no real credentials required</span>
    </div>
  </div>
}

function InfoModal({ message, onClose }: { message: string, onClose: () => void }) {
  return <div className="modal-backdrop" onMouseDown={onClose}><section className="info-modal" onMouseDown={(event) => event.stopPropagation()}>
    <button className="modal-close" onClick={onClose} aria-label="Close"><X size={19} /></button>
    <span className="info-icon"><CircleHelp /></span><h2>UNIFIX information</h2><p>{message}</p><button className="primary" onClick={onClose}>Got it</button>
  </section></div>
}

function BookingModal({ step, setStep, service, setService, scheduled, workers, sort, setSort, selectedWorker, confirmWorker, onClose, onCustomer }: {
  step: number, setStep: (n: number) => void, service: string, setService: (s: string) => void,
  scheduled: boolean,
  workers: Worker[], sort: string, setSort: (s: string) => void, selectedWorker: string | null,
  confirmWorker: (name: string | null) => void, onClose: () => void, onCustomer: (worker: Worker, details: { title: string, description: string, urgency: string, attachmentNames: string[] }) => void
}) {
  const [passportWorker, setPassportWorker] = useState<Worker | null>(null)
  const [title, setTitle] = useState('Switchboard sparking issue')
  const [description, setDescription] = useState('The main switchboard near the kitchen is making a crackling sound and one of the switches is warm.')
  const [urgency, setUrgency] = useState(scheduled ? 'Scheduled — choose a time' : 'Priority — within 2–3 hours')
  const [media, setMedia] = useState<File[]>([])
  const [scheduledDate, setScheduledDate] = useState('')
  const [today] = useState(() => {
    const date = new Date()
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
  })
  const [scheduledTime, setScheduledTime] = useState('10:00')
  const [isScheduled, setIsScheduled] = useState(scheduled)
  const [locationConfirmed, setLocationConfirmed] = useState(false)
  const [locationView, setLocationView] = useState<'map' | 'address' | null>('map')
  const [locationSearch, setLocationSearch] = useState('')
  const [locationName, setLocationName] = useState('Indiranagar, Bengaluru')
  const [mapQuery, setMapQuery] = useState('Indiranagar, Bengaluru')
  const [locationStatus, setLocationStatus] = useState('')
  const locationWatchId = useRef<number | null>(null)
  const [address, setAddress] = useState({
    house: '',
    apartment: '',
    area: 'Indiranagar',
    landmark: '',
    firstName: '',
    lastName: '',
    mobile: '',
  })
  const mediaPreviews = useMemo(() => media.map((file) => file.type.startsWith('image/') ? URL.createObjectURL(file) : null), [media])

  const useCurrentLocation = () => {
    setLocationStatus('Locating...')
    if (!navigator.geolocation) {
      setLocationStatus('Location services are unavailable')
      return
    }
    if (locationWatchId.current !== null) navigator.geolocation.clearWatch(locationWatchId.current)
    locationWatchId.current = navigator.geolocation.watchPosition(
      (position) => {
        const coordinates = `${position.coords.latitude.toFixed(6)},${position.coords.longitude.toFixed(6)}`
        setLocationName('Current location')
        setMapQuery(coordinates)
        setLocationStatus('Current location found')
      },
      (error) => setLocationStatus(error.code === 1 ? 'Location permission denied' : 'Unable to access location'),
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 5000 },
    )
  }

  useEffect(() => () => {
    if (locationWatchId.current !== null) navigator.geolocation.clearWatch(locationWatchId.current)
  }, [])

  const confirmAddress = () => {
    setLocationName(locationSearch.trim() || address.area || 'Selected location')
    setLocationConfirmed(true)
    setLocationView(null)
  }

  useEffect(() => () => {
    mediaPreviews.forEach((preview) => {
      if (preview) URL.revokeObjectURL(preview)
    })
  }, [mediaPreviews])
  return <div className="modal-backdrop" onMouseDown={onClose}>
    <div className="booking-modal" onMouseDown={(e) => e.stopPropagation()}>
      <div className="booking-top">
        <div>{locationView ? locationView === 'address' && <button className="back-button" onClick={() => setLocationView('map')}><ArrowLeft size={18} /></button> : step > 1 && <button className="back-button" onClick={() => setStep(step - 1)}><ArrowLeft size={18} /></button>}<strong>{locationView === 'map' ? 'Select your location' : locationView === 'address' ? 'Add address details' : step === 1 ? 'Describe your need' : step === 2 ? 'Finding nearby professionals' : 'Compare quotations'}</strong></div>
        <button className="modal-close" onClick={onClose}><X size={19} /></button>
      </div>
      {step < 4 && <div className="progress-track"><span style={{ width: `${step * 25}%` }} /></div>}

      {locationView === 'map' && <div className="location-map-screen">
        <div className="location-map">
          <form className="map-search" onSubmit={(event) => { event.preventDefault(); if (locationSearch.trim()) setMapQuery(locationSearch.trim()) }}>
            <Search size={17} />
            <input value={locationSearch} onChange={(event) => setLocationSearch(event.target.value)} placeholder="Search for an area, landmark or location" />
            <button type="submit" aria-label="Search map">Search</button>
          </form>
          <button className="current-location" type="button" onClick={useCurrentLocation}><Navigation size={16} /> Get current location</button>
          {locationStatus && <span className="location-status">{locationStatus}</span>}
          <iframe
            className="google-map"
            title="Google Map location picker"
            src={`https://maps.google.com/maps?q=${encodeURIComponent(mapQuery)}&z=16&output=embed`}
            loading="eager"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
          <div className="map-place-card"><strong>Delivery location</strong><span>{locationSearch.trim() || locationName}</span></div>
          <button className="primary location-use-button" type="button" onClick={() => setLocationView('address')}>Use this location <ChevronRight size={17} /></button>
        </div>
      </div>}

      {locationView === 'address' && <div className="location-address-screen">
        <div className="selected-location-strip"><MapPin size={18} /><div><strong>{locationSearch.trim() || locationName}</strong><span>Selected delivery location</span></div><button type="button" onClick={() => setLocationView('map')}>Change location</button></div>
        <h3>Area details</h3>
        <div className="address-grid">
          <label>Apartment / House No. *<input value={address.house} onChange={(event) => setAddress({ ...address, house: event.target.value })} placeholder="e.g. 12/228" /></label>
          <label>Apartment name<input value={address.apartment} onChange={(event) => setAddress({ ...address, apartment: event.target.value })} placeholder="Apartment name" /></label>
          <label>Area *<input value={address.area} onChange={(event) => setAddress({ ...address, area: event.target.value })} /></label>
          <label>Street / Landmark<input value={address.landmark} onChange={(event) => setAddress({ ...address, landmark: event.target.value })} placeholder="e.g. Near park" /></label>
        </div>
        <h3>Personal details</h3>
        <div className="address-grid">
          <label>First name *<input value={address.firstName} onChange={(event) => setAddress({ ...address, firstName: event.target.value })} /></label>
          <label>Last name *<input value={address.lastName} onChange={(event) => setAddress({ ...address, lastName: event.target.value })} /></label>
          <label>Mobile number *<input value={address.mobile} inputMode="tel" onChange={(event) => setAddress({ ...address, mobile: event.target.value })} /></label>
        </div>
        <button className="primary full address-confirm" disabled={!address.house.trim() || !address.area.trim() || !address.firstName.trim() || !address.lastName.trim() || !address.mobile.trim()} onClick={confirmAddress}>Confirm address</button>
      </div>}

      {!locationView && step === 1 && <div className="booking-body">
        <div className="step-label">1 of 3 · Service details</div>
        <div className="form-section">
          <label>What do you need help with?</label>
          <div className="category-select">
            {services.slice(0, 6).map((item) => { const Icon = item.icon; return <button key={item.name} className={service === item.name ? 'selected' : ''} onClick={() => { setService(item.name); confirmWorker(null) }}><Icon size={18} /><span>{item.name}</span></button> })}
          </div>
        </div>
        <div className="form-grid">
          <label>Problem title<input value={title} onChange={(event) => setTitle(event.target.value)} /></label>
          <label>Urgency<select value={urgency} onChange={(event) => { setUrgency(event.target.value); setIsScheduled(event.target.value.startsWith('Scheduled')) }}><option>Priority — within 2–3 hours</option><option>Scheduled — choose a time</option></select></label>
        </div>
        <label>Describe the problem<textarea value={description} onChange={(event) => setDescription(event.target.value)} /></label>
        {isScheduled && <div className="form-grid schedule-fields"><label>Preferred date<input type="date" value={scheduledDate} min={today} onChange={(event) => setScheduledDate(event.target.value)} required /></label><label>Time slot<select value={scheduledTime} onChange={(event) => setScheduledTime(event.target.value)}><option>10:00</option><option>12:00</option><option>14:00</option><option>16:00</option></select></label></div>}
        <div className="form-grid">
          <label>Photos or video<input className="media-input" type="file" accept="image/*,video/*" multiple onChange={(event) => setMedia(Array.from(event.target.files ?? []))} /><span className="upload-box"><Upload size={20} /><span><strong>{media.length ? `${media.length} file(s) selected` : 'Choose photos or video'}</strong><small>Image/video preview attached to request</small></span></span></label>
          <label>Service location<button type="button" className="location-box" onClick={() => setLocationView('map')}><MapPin size={19} /><span><strong>{locationName}</strong><small>{locationConfirmed ? 'Location confirmed for this request' : 'Exact address shared after selection'}</small></span><ChevronRight size={17} /></button></label>
        </div>
        {media.length > 0 && <div className="media-preview">{media.map((file, index) => mediaPreviews[index] ? <img key={`${file.name}-${index}`} src={mediaPreviews[index] ?? undefined} alt={file.name} /> : <span key={`${file.name}-${index}`}><Video size={18} /> {file.name}</span>)}</div>}
        <button className="primary full" disabled={!title.trim() || !description.trim() || (isScheduled && !scheduledDate)} onClick={() => setStep(2)}>Find nearby professionals <ChevronRight size={18} /></button>
      </div>}

      {!locationView && step === 2 && <div className="matching-body">
        <div className="radar"><div className="radar-ring r1" /><div className="radar-ring r2" /><div className="radar-core"><MapPin size={28} /></div><span className="worker-dot d1" /><span className="worker-dot d2" /><span className="worker-dot d3" /></div>
        <h3>Matching with nearby {service.toLowerCase()} professionals</h3>
        <p>Searching within 3 km of Indiranagar</p>
        <div className="match-progress"><span /></div>
        <button className="primary" onClick={() => setStep(3)}>View {workers.length} matches</button>
      </div>}

      {!locationView && step === 3 && <div className="quotes-body">
        <div className="quotes-header"><div><span className="live-dot" /> {workers.length} matching professional{workers.length === 1 ? '' : 's'} available</div><label><span>Sort by</span><select value={sort} onChange={(e) => setSort(e.target.value)}><option>Recommended</option><option>Lowest price</option><option>Nearest</option><option>Highest rated</option><option>Earliest arrival</option></select></label></div>
        {workers.length === 0 ? <div className="empty-matches"><Search /><strong>No matching professional is available right now.</strong><span>Try a different service or check again later.</span></div> : <div className="quote-list">
          {workers.map((worker) => <div className={`quote-card ${selectedWorker === worker.name ? 'chosen' : ''}`} key={worker.name}>
            <div className="quote-worker"><img src={worker.image} alt="" /><div><strong>{worker.name} {worker.verified && <BadgeCheck size={15} fill="#2878D0" color="white" />}</strong><span><Star size={13} fill="#FFC83D" color="#FFC83D" /> {worker.rating} · {worker.jobs} jobs · {worker.experience}</span><button className="passport-link" onClick={() => setPassportWorker(worker)}>View Skill Passport</button></div></div>
            <div className="quote-meta"><span><Navigation size={14} /> {worker.distance} km away</span><span><Clock3 size={14} /> Arrives in {worker.arrival}</span></div>
            <div className="quote-price"><small>Estimated price</small><strong>₹{worker.price}</strong><span>includes visit fee</span></div>
            <button className={selectedWorker === worker.name ? 'selected-worker' : 'outline'} onClick={() => confirmWorker(worker.name)}>{selectedWorker === worker.name ? <><Check size={16} /> Selected</> : 'Select worker'}</button>
          </div>)}
        </div>}
        {selectedWorker !== null && <button className="primary full confirm-button" onClick={() => { const worker = workers.find((item) => item.name === selectedWorker); if (worker)         onCustomer(worker, { title, description, urgency: isScheduled ? `${urgency} · ${scheduledDate} at ${scheduledTime}` : urgency, attachmentNames: media.map((file) => file.name) }) }}>Accept {selectedWorker} & confirm booking <ChevronRight size={18} /></button>}
      </div>}
      {passportWorker && <SkillPassportModal worker={passportWorker} onClose={() => setPassportWorker(null)} />}
    </div>
  </div>
}

function Dashboard({ role, onExit, openBooking, notice, setNotice, booking, updateBooking, signedInName }: {
  role: Role
  onExit: () => void
  openBooking: (service?: string, scheduled?: boolean) => void
  notice: string
  setNotice: (n: string) => void
  booking: DemoBooking | null
  updateBooking: (updates: Partial<DemoBooking>) => void
  signedInName: string
}) {
  const [tab, setTab] = useState(role === 'customer' ? 'Overview' : role === 'worker' ? 'Overview' : 'Overview')
  const [workerOnline, setWorkerOnline] = useState(true)
  const [mobileDashboardNav, setMobileDashboardNav] = useState(false)

  const customerTabs = ['Overview', 'My bookings', 'Community', 'Payments', 'Profile']
  const workerTabs = ['Overview', 'Opportunities', 'My jobs', 'Earnings', 'Availability', 'Skill Passport']
  const adminTabs = ['Overview', 'Customers', 'Workers', 'Bookings', 'Disputes', 'Categories']
  const tabs = role === 'customer' ? customerTabs : role === 'worker' ? workerTabs : adminTabs

  return <div className="dashboard">
    <aside className={`sidebar ${mobileDashboardNav ? 'mobile-open' : ''}`}>
      <div className="side-logo"><Logo /></div>
      <nav>
        {tabs.map((item) => {
          const icons: Record<string, typeof Home> = { Overview: LayoutDashboard, 'My bookings': ClipboardList, Community: Users, Payments: WalletCards, Profile: UserRound, Opportunities: BriefcaseBusiness, 'My jobs': ClipboardList, Earnings: BarChart3, Availability: CalendarDays, 'Skill Passport': BadgeCheck, Customers: UserRound, Workers: BriefcaseBusiness, Bookings: ClipboardList, Disputes: AlertTriangle, Categories: Grid2X2 }
          const Icon = icons[item] || Grid2X2
          return <button key={item} className={tab === item ? 'active' : ''} onClick={() => { setTab(item); setMobileDashboardNav(false) }}><Icon size={18} /><span>{item}</span>{item === 'Opportunities' && <em>{demoOpportunities.length}</em>}</button>
        })}
      </nav>
      <div className="side-bottom"><button onClick={() => { setNotice('Support is ready to help'); setMobileDashboardNav(false) }}><CircleHelp size={18} /> Help & support</button><button onClick={onExit}><LogOut size={18} /> Log out</button></div>
    </aside>
    <button className={`side-overlay ${mobileDashboardNav ? 'open' : ''}`} onClick={() => setMobileDashboardNav(false)} aria-label="Close dashboard navigation" />
    <main className="dashboard-main">
      <header className="dash-header">
        <button className="dashboard-menu" onClick={() => setMobileDashboardNav(!mobileDashboardNav)} aria-label="Toggle dashboard navigation">{mobileDashboardNav ? <X size={19} /> : <Menu size={19} />}</button>
        <div className="mobile-logo"><Logo /></div>
        <div className="dash-location"><MapPin size={16} /><span>{role === 'customer' ? 'Indiranagar, Bengaluru' : role === 'worker' ? 'Available within 5 km' : 'UNIFIX Operations'}</span><ChevronDown size={14} /></div>
        <div className="dash-actions">{role === 'worker' && <button className={`online-toggle ${workerOnline ? 'on' : ''}`} onClick={() => setWorkerOnline(!workerOnline)}><span /> {workerOnline ? 'Online' : 'Offline'}</button>}<button className="icon-button" onClick={() => setNotice('You have 3 new notifications')}><Bell size={19} /><i /></button><button className="avatar" onClick={() => setTab(role === 'customer' ? 'Profile' : role === 'worker' ? 'Skill Passport' : 'Workers')} aria-label="Open account profile"><span>{role === 'customer' ? 'PS' : role === 'worker' ? 'RK' : 'AD'}</span></button></div>
      </header>

      {notice && <div className="toast"><CircleCheck size={17} /> {notice}<button onClick={() => setNotice('')}><X size={14} /></button></div>}

      {role === 'customer' && <CustomerDashboard tab={tab} setTab={setTab} openBooking={openBooking} booking={booking} updateBooking={updateBooking} setNotice={setNotice} signedInName={signedInName} />}
      {role === 'worker' && <WorkerDashboard tab={tab} setTab={setTab} setNotice={setNotice} booking={booking} updateBooking={updateBooking} online={workerOnline} signedInName={signedInName} />}
      {role === 'admin' && <AdminDashboard tab={tab} setNotice={setNotice} />}
    </main>
  </div>
}

function CustomerDashboard({ tab, setTab, openBooking, booking, updateBooking, setNotice, signedInName }: {
  tab: string
  setTab: (tab: string) => void
  openBooking: (service?: string, scheduled?: boolean) => void
  booking: DemoBooking | null
  updateBooking: (updates: Partial<DemoBooking>) => void
  setNotice: (notice: string) => void
  signedInName: string
}) {
  if (tab !== 'Overview') return <CustomerSection tab={tab} setTab={setTab} booking={booking} updateBooking={updateBooking} setNotice={setNotice} openBooking={openBooking} />
  const bookingProgress = booking
    ? booking.status === 'Confirmed complete' || booking.status === 'Dispute under review'
      ? demoJobStages.length - 1
      : demoJobStages.findIndex((stage) => stage.status === booking.status)
    : -1
  return <div className="dash-content">
    <div className="welcome-row"><div><span>MONDAY, 20 JULY</span><h1>{getTimeGreeting()}, {getFirstName(signedInName)}</h1><p>What can we help you with today?</p></div><div className="weather"><span>28°C</span><small>Bengaluru</small></div></div>
    <div className="customer-hero">
      <div className="customer-hero-copy"><span>NEED HELP NOW?</span><h2>A trusted professional,<br />right at your door.</h2><p>Get matched with verified local experts in minutes.</p><button className="yellow" onClick={() => openBooking()}><Zap size={18} fill="currentColor" /> Find priority service</button></div>
      <img src="https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?auto=format&fit=crop&w=700&q=82" alt="Home repair professional" />
    </div>
    {booking && isDemoJobStatus(booking.status) && <WorkerTrackingMap booking={booking} audience="customer" />}
    <div className="dash-section-title"><h2>What do you need today?</h2><button onClick={() => openBooking()}>View all <ChevronRight size={15} /></button></div>
    <div className="quick-services">{services.map((service) => { const Icon = service.icon; return <button key={service.name} onClick={() => openBooking(service.name)}><span style={{ background: service.color }}><Icon size={21} /></span><strong>{service.name}</strong><small>{service.count}</small></button> })}</div>
    <div className="dashboard-grid">
      <section className="active-card"><div className="dash-section-title"><h2>{booking ? 'Your active booking' : 'Active booking'}</h2><button onClick={() => setTab('My bookings')}>View details</button></div>{booking ? <><div className="booking-row"><img src={booking.worker.image} alt="" /><div><span className="status"><i /> {booking.status}</span><strong>{booking.title}</strong><small>{booking.worker.name} · {booking.urgency}</small></div><strong className="booking-price">₹{booking.worker.price}</strong></div><div className="status-track">{['On the way', 'Arrived', 'Inspection', 'Working', 'Completed'].map((step, index) => <span key={step} className={index <= bookingProgress ? 'done' : ''}>{step}</span>)}</div></> : <div className="booking-row"><div><strong>No active service request yet</strong><small>Create a request to compare local professionals.</small></div><button className="outline" onClick={() => openBooking()}>Book a service</button></div>}</section>
      <section className="help-card"><CalendarDays /><div><span>SCHEDULED SERVICE</span><h3>Plan it for later</h3><p>Choose a convenient date and time.</p></div><button onClick={() => openBooking('Electrician', true)}>Schedule a booking <ChevronRight size={15} /></button></section>
    </div>
  </div>
}

function CustomerSection({ tab, setTab, booking, updateBooking, setNotice, openBooking }: {
  tab: string
  setTab: (tab: string) => void
  booking: DemoBooking | null
  updateBooking: (updates: Partial<DemoBooking>) => void
  setNotice: (notice: string) => void
  openBooking: (service?: string, scheduled?: boolean) => void
}) {
  const [message, setMessage] = useState('')
  const [communityJoined, setCommunityJoined] = useState(() => localStorage.getItem('unifix-community') === 'joined')
  const [profileSaved, setProfileSaved] = useState(false)
  const [disputeText, setDisputeText] = useState('')

  if (tab === 'My bookings') return <div className="dash-content">
    <div className="page-title"><span>YOUR SERVICES</span><h1>Your bookings</h1></div>
    {!booking ? <div className="empty-state"><ClipboardList /><h3>No bookings yet</h3><p>Start by describing the household service you need.</p><button className="primary" onClick={() => openBooking()}>Create a booking</button></div> : <section className="detail-card">
      <div className="detail-heading"><div><span className="status"><i /> {booking.status}</span><h2>{booking.title}</h2><p>{booking.service} · {booking.id}</p></div><strong>₹{booking.worker.price}</strong></div>
      <div className="worker-detail"><img src={booking.worker.image} alt={booking.worker.name} /><div><strong>{booking.worker.name}</strong><span>{booking.worker.skill} · ★ {booking.worker.rating} · {booking.worker.experience}</span><small>Demo professional · Identity label shown for prototype</small></div><button className="outline" onClick={() => setMessage('passport')}>View Skill Passport</button></div>
      <div className="booking-detail-grid"><div><small>Problem</small><span>{booking.description}</span></div><div><small>Appointment</small><span>{booking.urgency}</span></div><div><small>Contact</small><span>+91 98765 43210 · Revealed after selection</span></div><div><small>Payment</small><span>{booking.payment}</span></div></div>
      {booking.status === 'Completed' && <div className="customer-actions"><button className="primary" onClick={() => { updateBooking({ status: 'Confirmed complete' }); setNotice('Work completion confirmed') }}>Confirm work completed</button><button className="outline" onClick={() => setMessage('review')}>Rate your professional</button><button className="outline" onClick={() => setMessage('dispute')}>Raise a dispute</button></div>}
      {booking.status !== 'Completed' && booking.status !== 'Confirmed complete' && <div className="detail-footer"><p>Track progress and see the evidence once your professional completes the work.</p><button className="outline" onClick={() => setMessage('dispute')}>Report a problem</button></div>}
      {booking.evidence && <div className="evidence-note"><BadgeCheck size={17} /> Completion evidence uploaded: {booking.evidence}</div>}
    </section>}
    {booking && isDemoJobStatus(booking.status) && <WorkerTrackingMap booking={booking} audience="customer" />}
    {message === 'passport' && booking && <SkillPassportModal worker={booking.worker} onClose={() => setMessage('')} />}
    {message === 'review' && <div className="inline-panel"><h3>How was your experience?</h3><div className="rating-choice">{[1,2,3,4,5].map((rating) => <button key={rating} onClick={() => { updateBooking({ rating }); setMessage(''); setNotice(`Thanks for your ${rating}-star review`) }}><Star fill="#FFC83D" color="#D9A900" /> {rating}</button>)}</div></div>}
    {message === 'dispute' && <div className="inline-panel"><h3>Tell us what happened</h3><textarea value={disputeText} placeholder="Describe the issue so our team can review it." onChange={(event) => setDisputeText(event.target.value)} /><button className="primary" disabled={!disputeText.trim()} onClick={() => { updateBooking({ dispute: disputeText, status: 'Dispute under review' }); setMessage(''); setDisputeText(''); setNotice('Dispute submitted for review') }}>Submit dispute</button></div>}
  </div>

  if (tab === 'Payments') return <div className="dash-content"><div className="page-title"><span>DEMO TRANSACTIONS</span><h1>Payments</h1></div>{booking ? <section className="detail-card"><div className="detail-heading"><div><h2>{booking.title}</h2><p>DEMO transaction · no real payment is processed</p></div><strong>₹{booking.worker.price}</strong></div><div className="booking-detail-grid"><div><small>Labour estimate</small><span>₹{Math.round(booking.worker.price * .8)}</span></div><div><small>Visit fee</small><span>₹{Math.round(booking.worker.price * .2)}</span></div><div><small>Payment status</small><span>{booking.payment}</span></div><div><small>Settlement status</small><span>{booking.payment.includes('successful') ? 'Pending demo settlement' : 'Not initiated'}</span></div></div><div className="customer-actions"><button className="primary" onClick={() => { updateBooking({ payment: 'Demo payment successful' }); setNotice('Demo payment successful') }}>Pay ₹{booking.worker.price} (DEMO)</button><button className="outline" onClick={() => { updateBooking({ payment: 'Refund requested' }); setNotice('Demo refund request submitted') }}>Request refund</button></div><div className="demo-banner">DEMO ONLY · Transactions are simulated. No money will be charged.</div></section> : <div className="empty-state"><WalletCards /><h3>No transactions yet</h3><p>Payment details appear after a booking is accepted.</p></div>}</div>

  if (tab === 'Community') return <div className="dash-content"><div className="page-title"><span>BOOK TOGETHER</span><h1>Community Booking</h1></div><section className="detail-card community-card"><span className="community-kicker"><Users size={16} /> INDIRANAGAR COMMUNITY</span><h2>Apartment plumbing inspection</h2><p>Join neighbours to book one professional for a shared inspection. Lower per-home visit cost, same individual service.</p><div className="community-progress"><span style={{ width: `${communityJoined ? 70 : 60}%` }} /></div><div className="community-stats"><strong>{communityJoined ? '7' : '6'} of 10 households joined</strong><span>Estimated ₹350 per household</span></div><div className="customer-actions"><button className="primary" onClick={() => { localStorage.setItem('unifix-community', 'joined'); setCommunityJoined(true); setNotice('You joined the community request') }}>{communityJoined ? 'Joined ✓' : 'Join this request'}</button><button className="outline" onClick={() => setMessage('Your community request is drafted. Add the service details in the booking form to invite neighbours.')}>Create community request</button></div>{message && <p className="inline-message">{message}</p>}</section></div>

  if (tab === 'Profile') return <div className="dash-content"><div className="page-title"><span>ACCOUNT SETTINGS</span><h1>Your profile</h1></div><section className="detail-card profile-form"><label>Full name<input defaultValue={signedInName} /></label><label>Email address<input defaultValue={`${signedInName.toLowerCase().replace(/\s+/g, '')}@example.com`} /></label><label>Phone number<input defaultValue="+91 98765 43210" /></label><label>Service location<input defaultValue="Indiranagar, Bengaluru" /></label><button className="primary" onClick={() => { setProfileSaved(true); setNotice('Profile details saved on this device') }}>Save profile</button>{profileSaved && <span className="inline-message">Profile saved.</span>}</section></div>

  return <div className="dash-content"><div className="page-title"><span>YOUR ACCOUNT</span><h1>{tab}</h1></div><button className="primary" onClick={() => setTab('Overview')}>Back to overview</button></div>
}

function WorkerTrackingMap({ booking, audience }: { booking: DemoBooking, audience: 'customer' | 'worker' }) {
  const [now, setNow] = useState(() => Date.now())
  const simulationStartedAt = booking.simulationStartedAt ?? now
  useEffect(() => {
    if (booking.status !== 'On the way') return
    const timer = window.setInterval(() => setNow(Date.now()), 100)
    return () => window.clearInterval(timer)
  }, [booking.status, booking.simulationStartedAt])

  const travelDuration = 7000
  const elapsed = Math.max(0, now - simulationStartedAt)
  const displayedProgress = booking.status === 'On the way' ? Math.min(100, elapsed / travelDuration * 100) : 100
  const routeProgress = (displayedProgress / 100) * (trackingRoute.length - 1)
  const segmentIndex = Math.min(Math.floor(routeProgress), trackingRoute.length - 2)
  const segmentFraction = routeProgress - segmentIndex
  const start = trackingRoute[segmentIndex]
  const end = trackingRoute[segmentIndex + 1]
  const bikePosition = {
    x: start.x + (end.x - start.x) * segmentFraction,
    y: start.y + (end.y - start.y) * segmentFraction,
  }
  const path = trackingRoute.map((point, index) => `${index === 0 ? 'M' : 'L'} ${point.x} ${point.y}`).join(' ')
  const etaSeconds = Math.max(1, Math.ceil((travelDuration - elapsed) / 1000))
  const customerHeading: Record<string, string> = {
    'On the way': 'Your professional is on the way',
    Arrived: 'Your professional has arrived',
    'Inspection completed': 'Inspection completed',
    'Work in progress': 'Work is in progress',
    Completed: 'Job completed',
  }
  const workerHeading: Record<string, string> = {
    'On the way': 'Riding to the customer',
    Arrived: 'You have arrived',
    'Inspection completed': 'Inspection completed',
    'Work in progress': 'Work is in progress',
    Completed: 'Job completed',
  }
  const statusCaption: Record<string, string> = {
    'On the way': `${etaSeconds} sec`,
    Arrived: 'Arrived',
    'Inspection completed': 'Inspecting',
    'Work in progress': 'Working',
    Completed: 'Complete',
  }

  return <section className="tracking-card" aria-label="Worker arrival tracking">
    <div className="tracking-card-header">
      <div><span className="tracking-kicker"><i /> DEMO LIVE SIMULATION · 30 SEC</span><h2>{(audience === 'customer' ? customerHeading : workerHeading)[booking.status]}</h2></div>
      <div className="tracking-eta"><small>{booking.status === 'On the way' ? 'ARRIVING IN' : 'CURRENT STATUS'}</small><strong>{statusCaption[booking.status]}</strong></div>
    </div>
    <svg className="tracking-map" viewBox="0 0 320 220" role="img" aria-label={`Simulated 2D route for ${booking.worker.name} travelling to Indiranagar`}>
      <rect width="320" height="220" rx="12" fill="#EEF3EC" />
      <path d="M0 40H320 M0 108H320 M0 180H320 M55 0V220 M135 0V220 M240 0V220" stroke="white" strokeWidth="16" />
      <path d="M0 40H320 M0 108H320 M0 180H320 M55 0V220 M135 0V220 M240 0V220" stroke="#DDE4E5" strokeWidth="1" strokeDasharray="4 5" />
      <text x="12" y="29">12th Main Rd</text><text x="145" y="96">CMH Road</text><text x="194" y="205">Indiranagar</text>
      <path d={path} fill="none" stroke="#A8C8E8" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
      <path d={path} fill="none" stroke="#2878D0" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" strokeDasharray={`${Math.max(displayedProgress, 2)} 100`} pathLength="100" />
      <g transform="translate(270 40)" aria-label={audience === 'customer' ? 'Your home' : 'Customer location'}>
        <circle r="17" fill="#E96B55" stroke="white" strokeWidth="3" />
        <path d="M-8 0 0-7 8 0V8H3V2H-3V8H-8Z" fill="white" />
      </g>
      <g transform={`translate(${bikePosition.x} ${bikePosition.y})`} className="tracking-bike" aria-label={`${booking.worker.name}'s bike`}>
        <circle r="16" fill="#173B66" stroke="white" strokeWidth="3" />
        <circle cx="-6" cy="4" r="4" fill="none" stroke="white" strokeWidth="1.5" />
        <circle cx="6" cy="4" r="4" fill="none" stroke="white" strokeWidth="1.5" />
        <path d="m-6 4 4-7 4 7h-8l4-7 4-2m-2 2h4" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <g className="map-label" transform="translate(14 148)"><rect width="66" height="18" rx="9" /><text x="33" y="12">{audience === 'customer' ? 'Worker' : 'You'}</text></g>
      <g className="map-label destination" transform="translate(235 10)"><rect width="72" height="18" rx="9" /><text x="36" y="12">{audience === 'customer' ? 'Your home' : 'Customer'}</text></g>
    </svg>
    <div className="tracking-card-footer">
      <img src={booking.worker.image} alt="" />
      <div><strong>{audience === 'customer' ? `${booking.worker.name} · ${booking.worker.skill}` : `Your job · ${booking.service}`}</strong><span>Bike route simulation · approximate location only</span></div>
      <span className="tracking-distance">{(booking.worker.distance * (1 - displayedProgress / 100)).toFixed(1)} km away</span>
    </div>
  </section>
}

function WorkerDashboard({ tab, setTab, setNotice, booking, updateBooking, online, signedInName }: {
  tab: string
  setTab: (tab: string) => void
  setNotice: (notice: string) => void
  booking: DemoBooking | null
  updateBooking: (updates: Partial<DemoBooking>) => void
  online: boolean
  signedInName: string
}) {
  if (tab !== 'Overview') return <WorkerSection tab={tab} setTab={setTab} booking={booking} updateBooking={updateBooking} setNotice={setNotice} online={online} />
  return <div className="dash-content">
    <div className="welcome-row"><div><span>WORKER WORKSPACE</span><h1>{getTimeGreeting()}, {getFirstName(signedInName)}</h1><p>Here’s what’s happening today.</p></div><button className="primary" onClick={() => setTab('Skill Passport')}><UserRound size={17} /> View profile</button></div>
    <div className="metric-grid"><div><span>Today’s earnings</span><strong>₹1,850</strong><small className="up">+18% from yesterday</small></div><div><span>Completed jobs</span><strong>120</strong><small>All time</small></div><div><span>Pending settlement</span><strong>₹4,320</strong><small>Available Friday</small></div><div><span>Customer rating</span><strong>4.8 <Star size={16} fill="#FFC83D" /></strong><small>Based on 104 reviews</small></div></div>
    <div className="dash-section-title"><h2>Available opportunities</h2><button onClick={() => setTab('Opportunities')}>View all <ChevronRight size={15} /></button></div>
    <div className="opportunity-grid">
      {booking?.worker.name === 'Ramesh Kumar' && (booking.status === 'Accepted' || isDemoJobStatus(booking.status)) && <div className="opportunity-card"><div className="opportunity-top"><span className="priority-label"><Zap size={12} /> Customer selected you</span><span>{booking.worker.distance} km away</span></div><h3>{booking.title}</h3><p>{booking.description}</p><div className="opportunity-meta"><span><Clock3 size={14} /> {booking.urgency}</span><span><MapPin size={14} /> Indiranagar · approximate</span></div><button onClick={() => setTab('My jobs')}>Open live job</button></div>}
      {demoOpportunities.map((opportunity) => <div className="opportunity-card" key={opportunity.id}>
        <div className="opportunity-top"><span className={opportunity.appointment.startsWith('Today') ? 'priority-label' : 'scheduled-label'}>{opportunity.appointment.startsWith('Today') ? <Zap size={12} /> : <CalendarDays size={12} />}{opportunity.service} · {opportunity.appointment}</span><span>{opportunity.distance} away</span></div>
        <h3>{opportunity.title}</h3><p>{opportunity.description}</p>
        <div className="opportunity-meta"><span><Clock3 size={14} /> {opportunity.responseTime}</span><span><MapPin size={14} /> {opportunity.location} · approx.</span></div>
        <div className="opportunity-preview-facts"><span>Budget guide · ₹{opportunity.estimate}</span><span>{opportunity.attachments ? `${opportunity.attachments} customer photos` : 'No customer attachments'}</span></div>
        <button onClick={() => setTab('Opportunities')}>View opportunity details</button>
      </div>)}
    </div>
  </div>
}

function WorkerSection({ tab, setTab, booking, updateBooking, setNotice, online }: {
  tab: string
  setTab: (tab: string) => void
  booking: DemoBooking | null
  updateBooking: (updates: Partial<DemoBooking>) => void
  setNotice: (notice: string) => void
  online: boolean
}) {
  const [evidenceName, setEvidenceName] = useState('')
  const [labour, setLabour] = useState('650')
  const [visitFee, setVisitFee] = useState('100')
  const [offerOpportunity, setOfferOpportunity] = useState<string | null>(null)
  const [dismissedOpportunities, setDismissedOpportunities] = useState<string[]>(() => {
    const saved = localStorage.getItem('unifix-dismissed-opportunities')
    if (!saved) return []
    try {
      const parsed: unknown = JSON.parse(saved)
      return Array.isArray(parsed) ? parsed.filter((id): id is string => typeof id === 'string') : []
    } catch (error) {
      console.error('Could not load dismissed demo opportunities.', error)
      return []
    }
  })
  const [submittedQuotes, setSubmittedQuotes] = useState<Record<string, number>>(() => {
    const saved = localStorage.getItem('unifix-worker-offers')
    if (!saved) return {}
    try {
      const parsed: unknown = JSON.parse(saved)
      if (typeof parsed === 'object' && parsed !== null && !Array.isArray(parsed)) {
        return Object.fromEntries(Object.entries(parsed).filter((entry): entry is [string, number] => typeof entry[1] === 'number'))
      }
    } catch (error) {
      console.error('Could not load saved demo quotations.', error)
    }
    return {}
  })
  const [availability, setAvailability] = useState(() => localStorage.getItem('unifix-availability') ?? 'weekdays')
  const assignedBooking = booking?.worker.name === 'Ramesh Kumar' ? booking : null
  const quotationTotal = Number(labour) + Number(visitFee)
  const updateDemoJobStage = (status: typeof demoJobStages[number]['status']) => {
    const elapsedSeconds = demoJobStages.find((stage) => stage.status === status)?.elapsedSeconds ?? 0
    updateBooking({ status, simulationStartedAt: Date.now() - elapsedSeconds * 1000 })
    setNotice(`Booking status updated: ${status}`)
  }
  const downloadEarningsReport = () => {
    const csv = 'Job,Reference,Amount,Status\nSwitchboard repair,UF-104182,649,Settlement pending\nCeiling fan installation,UF-104095,1250,Settled (demo)\n'
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv' }))
    const link = document.createElement('a')
    link.href = url
    link.download = 'unifix-worker-earnings.csv'
    link.click()
    window.setTimeout(() => URL.revokeObjectURL(url), 0)
    setNotice('Demo earnings report downloaded')
  }

  if (tab === 'Skill Passport') return <div className="dash-content"><div className="page-title"><span>YOUR PROFESSIONAL PROFILE</span><h1>Skill Passport</h1></div><section className="passport-card">
    <div className="passport-hero"><img src={workers[0].image} alt="Ramesh Kumar" /><div><span className="identity-label"><ShieldCheck size={14} /> DEMO IDENTITY STATUS</span><h2>Ramesh Kumar</h2><p>Professional Electrician · Indiranagar, Bengaluru</p></div><strong>★ 4.8 <small>104 reviews</small></strong></div>
    <div className="passport-badges"><span><BadgeCheck /> Identity Verified <small>Demo label</small></span><span><BadgeCheck /> Certificate Verified <small>Admin reviewed · demo</small></span><span><BadgeCheck /> Skill Assessed <small>Demo assessment</small></span></div>
    <div className="passport-details"><div><small>Experience</small><strong>7 years</strong></div><div><small>Completed jobs</small><strong>120</strong></div><div><small>Primary skills</small><strong>Wiring · Switchboards · Fans</strong></div></div>
    <h3>Qualifications & work</h3><ul className="passport-list"><li>ITI Electrical Trade Certificate <span>Demo certificate entry</span></li><li>Residential safety and wiring <span>Skill assessment: passed (demo)</span></li></ul>
    <h3>Customer feedback</h3><blockquote>“Explained the repair clearly and completed the work on time.” <span>— Recent customer · Demo review</span></blockquote>
    <button className="outline" onClick={async () => {
      try {
        await navigator.clipboard.writeText(window.location.href)
        setNotice('Skill Passport link copied')
      } catch {
        setNotice('Could not copy the Skill Passport link. Check browser clipboard permissions.')
      }
    }}>Share Skill Passport</button>
  </section></div>

  if (tab === 'Earnings') return <div className="dash-content"><div className="page-title"><span>DEMO SETTLEMENTS</span><h1>Earnings & payments</h1></div><div className="metric-grid"><div><span>Today</span><strong>₹1,850</strong><small>Completed work</small></div><div><span>This week</span><strong>₹8,420</strong><small>4 completed jobs</small></div><div><span>This month</span><strong>₹32,650</strong><small>18 completed jobs</small></div><div><span>Pending settlement</span><strong>₹4,320</strong><small>Demo settlement</small></div></div><section className="detail-card"><div className="dash-section-title"><h2>Payment history</h2><button onClick={downloadEarningsReport}>Download report</button></div><div className="payment-row"><span>Switchboard repair · UF-104182</span><strong>₹649</strong><small>Completed · Settlement pending</small></div><div className="payment-row"><span>Ceiling fan installation · UF-104095</span><strong>₹1,250</strong><small>Settled · DEMO</small></div></section></div>

  if (tab === 'My jobs') return <div className="dash-content"><div className="page-title"><span>WORK IN PROGRESS</span><h1>My jobs</h1></div>{!assignedBooking ? <div className="empty-state"><BriefcaseBusiness /><h3>No selected jobs</h3><p>New assignments for Ramesh will appear here after a customer selects him.</p><button className="primary" onClick={() => setTab('Opportunities')}>View opportunities</button></div> : <><section className="detail-card"><div className="detail-heading"><div><span className="status"><i /> {assignedBooking.status}</span><h2>{assignedBooking.title}</h2><p>{assignedBooking.service} · Customer address revealed after acceptance</p></div><strong>₹{assignedBooking.worker.price}</strong></div><div className="booking-detail-grid">  <div><small>Customer</small><span>{assignedBooking.status === 'Accepted' ? 'Prince Sah · contact shared after assignment acceptance' : 'Prince Sah · +91 98765 43210'}</span></div><div><small>Locality</small><span>{assignedBooking.status === 'Accepted' ? 'Indiranagar · approximate' : 'Indiranagar, Bengaluru'}</span></div><div><small>Request</small><span>{assignedBooking.description}</span></div><div><small>Appointment</small><span>{assignedBooking.urgency}</span></div>{assignedBooking.attachmentNames?.length ? <div><small>Customer attachments</small><span>{assignedBooking.attachmentNames.join(', ')}</span></div> : null}</div><div className="job-controls">{demoJobStages.map(({ status }) => <button key={status} className={assignedBooking.status === status ? 'active' : ''} onClick={() => updateDemoJobStage(status)}>{status}</button>)}</div><label className="evidence-upload">Upload completion evidence<input type="file" accept="image/*,video/*" onChange={(event) => setEvidenceName(event.target.files?.[0]?.name ?? '')} /></label>{evidenceName && <button className="primary" onClick={() => { updateBooking({ evidence: evidenceName }); setNotice('Before/after evidence uploaded to demo booking') }}>Save evidence: {evidenceName}</button>}</section>{isDemoJobStatus(assignedBooking.status) && <WorkerTrackingMap booking={assignedBooking} audience="worker" />}</>}</div>

  if (tab === 'Opportunities') return <div className="dash-content"><div className="page-title"><span>NEARBY REQUESTS · DEMO DATA</span><h1>Job opportunities</h1><p>Request details are shared without an exact address or customer contact.</p></div>{!online && <div className="demo-banner">You are offline. You can review opportunities, but you must go online before sending a quotation.</div>}<div className="opportunity-grid">
    {assignedBooking && assignedBooking.status !== 'Completed' && assignedBooking.status !== 'Confirmed complete' && <section className="opportunity-card"><div className="opportunity-top"><span className="priority-label"><Zap size={12} /> Customer selected you · assignment</span><span>{assignedBooking.worker.distance} km away</span></div><h3>{assignedBooking.title}</h3><p>{assignedBooking.description}</p><div className="opportunity-facts"><span><small>Service</small>{assignedBooking.service}</span><span><small>Appointment</small>{assignedBooking.urgency}</span><span><small>Area</small>Indiranagar · approximate</span><span><small>Customer attachments</small>{assignedBooking.attachmentNames?.length ? assignedBooking.attachmentNames.join(', ') : 'None'}</span><span><small>Agreed estimate</small>₹{assignedBooking.worker.price}</span></div><button onClick={() => setTab('My jobs')}>Open assigned job</button></section>}
    {demoOpportunities.filter((opportunity) => !dismissedOpportunities.includes(opportunity.id)).map((opportunity) => <section className="opportunity-card" key={opportunity.id}>
      <div className="opportunity-top"><span className={opportunity.appointment.startsWith('Today') ? 'priority-label' : 'scheduled-label'}>{opportunity.appointment.startsWith('Today') ? <Zap size={12} /> : <CalendarDays size={12} />}{opportunity.service} · {opportunity.appointment}</span><span>{opportunity.distance} away</span></div>
      <h3>{opportunity.title}</h3><p>{opportunity.description}</p>
      <div className="opportunity-facts"><span><small>Appointment</small>{opportunity.appointment}</span><span><small>Area</small>{opportunity.location} · approximate</span><span><small>Response window</small>{opportunity.responseTime}</span><span><small>Customer attachments</small>{opportunity.attachments ? `${opportunity.attachments} photos` : 'None'}</span><span><small>Customer budget guide</small>About ₹{opportunity.estimate}</span></div>
      {submittedQuotes[opportunity.id] !== undefined ? <div className="quote-submitted">Quotation sent · ₹{submittedQuotes[opportunity.id]}</div> : <><button disabled={!online} onClick={() => setOfferOpportunity(opportunity.id)}>Submit quotation</button><button className="outline decline-button" onClick={() => { const next = [...dismissedOpportunities, opportunity.id]; localStorage.setItem('unifix-dismissed-opportunities', JSON.stringify(next)); setDismissedOpportunities(next); setNotice('Opportunity dismissed from your list') }}>Decline opportunity</button></>}
    </section>)}
  </div>
  {offerOpportunity && <div className="inline-panel"><button className="panel-close" onClick={() => setOfferOpportunity(null)} aria-label="Close quotation form"><X size={17} /></button><h3>Send your quotation for {demoOpportunities.find((opportunity) => opportunity.id === offerOpportunity)?.title}</h3><div className="form-grid"><label>Labour estimate (₹)<input type="number" min="0" value={labour} onChange={(event) => setLabour(event.target.value)} /></label><label>Visit fee (₹)<input type="number" min="0" value={visitFee} onChange={(event) => setVisitFee(event.target.value)} /></label></div><label>Materials / notes<input defaultValue="Materials charged separately after customer approval" /></label><button className="primary" disabled={!Number.isFinite(quotationTotal) || quotationTotal < 0 || !labour || !visitFee} onClick={() => { const next = { ...submittedQuotes, [offerOpportunity]: quotationTotal }; localStorage.setItem('unifix-worker-offers', JSON.stringify(next)); setSubmittedQuotes(next); setOfferOpportunity(null); setNotice(`Quotation of ₹${quotationTotal} submitted for review`) }}>Send ₹{quotationTotal} quotation</button></div>}
  </div>

  return <div className="dash-content"><div className="page-title"><span>WORK PREFERENCES</span><h1>Availability calendar</h1></div><section className="detail-card profile-form"><label>Working days<select value={availability} onChange={(event) => setAvailability(event.target.value)}><option value="weekdays">Monday to Friday</option><option value="weekends">Saturday and Sunday</option><option value="all-days">All week</option></select></label><label>Start time<input type="time" defaultValue="09:00" /></label><label>End time<input type="time" defaultValue="18:00" /></label><label>Preferred work radius<select defaultValue="5"><option value="3">3 km</option><option value="5">5 km</option><option value="10">10 km</option></select></label><button className="primary" onClick={() => { localStorage.setItem('unifix-availability', availability); setNotice('Availability preferences saved') }}>Save availability</button></section></div>
}

function SkillPassportModal({ worker, onClose }: { worker: Worker, onClose: () => void }) {
  const electrician = worker.skill === 'Electrician'
  return <div className="modal-backdrop passport-backdrop" onMouseDown={onClose}><section className="passport-modal" onMouseDown={(event) => event.stopPropagation()}>
    <button className="modal-close" onClick={onClose} aria-label="Close Skill Passport"><X size={19} /></button>
    <div className="passport-hero"><img src={worker.image} alt={worker.name} /><div><span className="identity-label"><ShieldCheck size={14} /> SKILL PASSPORT · DEMO PROFILE</span><h2>{worker.name}</h2><p>{worker.skill} · Bengaluru</p></div><strong>★ {worker.rating}<small>{worker.jobs} jobs</small></strong></div>
    <div className="passport-badges"><span><BadgeCheck /> Identity Verified <small>Demo label</small></span><span><BadgeCheck /> Certificate Verified <small>Admin-reviewed demo</small></span><span><BadgeCheck /> Skill Assessed <small>Assessment demo</small></span></div>
    <div className="passport-details"><div><small>Experience</small><strong>{worker.experience}</strong></div><div><small>Completed jobs</small><strong>{worker.jobs}</strong></div><div><small>Customer rating</small><strong>★ {worker.rating} / 5</strong></div></div>
    <h3>Skills & qualifications</h3><ul className="passport-list"><li>{electrician ? 'Residential wiring and switchboards' : `${worker.skill} — residential services`}<span>Skill assessed · demo</span></li><li>{electrician ? 'Electrical safety and fan installation' : 'Professional skills certificate'}<span>Certificate status: verified demo</span></li></ul>
    <h3>Customer feedback</h3><blockquote>“Professional, courteous, and clear about the work and pricing.”<span>— Customer review · illustrative demo text</span></blockquote>
    <p className="demo-banner">Verification labels and review information are illustrative demo data, not real-world credentials.</p>
    <button className="primary full" onClick={onClose}>Back to quotation</button>
  </section></div>
}

function AdminDashboard({ tab, setNotice }: { tab: string, setNotice: (n: string) => void }) {
  const [adminMessage, setAdminMessage] = useState('')
  const [recordStates, setRecordStates] = useState<Record<string, string>>({})
  const [chartRange, setChartRange] = useState('7')
  const names = tab === 'Customers'
    ? ['Prince Sah', 'Kavya Rao', 'Arjun Nair', 'Meera Iyer']
    : tab === 'Disputes'
      ? ['UF-104120 · Service quality', 'UF-104099 · Price concern', 'UF-104087 · Worker no-show']
      : tab === 'Bookings'
        ? ['UF-104182 · Switchboard repair', 'UF-104095 · Fan installation', 'UF-104071 · Plumbing inspection']
        : ['Ramesh Kumar', 'Suresh Patil', 'Amit Sharma', 'Ravi Gowda']
  const performAction = (name: string, action: string) => {
    setRecordStates((current) => ({ ...current, [name]: action }))
    setNotice(`${name}: ${action.toLowerCase()}`)
  }
  const exportReport = () => {
    const csv = 'Metric,Value\nCustomers,12420\nWorkers,1284\nCompleted jobs,8106\nDemo revenue,1280000\n'
    const link = document.createElement('a')
    link.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv' }))
    link.download = 'unifix-demo-report.csv'
    link.click()
    const url = link.href
    setNotice('Demo report downloaded')
    window.setTimeout(() => URL.revokeObjectURL(url), 0)
  }
  if (tab !== 'Overview') return <div className="dash-content"><div className="page-title"><span>ADMIN CONSOLE</span><h1>{tab}</h1></div><div className="admin-table"><div className="table-head"><span>Name / reference</span><span>Status</span><span>Service</span><span>Action</span></div>{names.map((name, i) => { const status = recordStates[name] ?? (tab === 'Workers' ? 'Verification pending' : tab === 'Disputes' ? 'Under review' : 'Active'); return <div className="table-row" key={name}><span>{name}</span><span className="table-status">{status}</span><span>{tab === 'Workers' ? (i % 2 ? 'Plumbing' : 'Electrical') : tab === 'Disputes' ? 'Case review' : tab === 'Bookings' ? 'Confirmed' : 'Customer'}</span><div className="admin-row-actions"><button onClick={() => setAdminMessage(`${name} — demo record. Status: ${status}. This prototype uses illustrative records.`)}>View</button>{tab === 'Workers' && <><button onClick={() => performAction(name, 'Approved')}>Approve</button><button onClick={() => performAction(name, 'Rejected')}>Reject</button></>}{tab === 'Disputes' && <button onClick={() => performAction(name, 'Resolved')}>Resolve</button>}{tab === 'Customers' && <button onClick={() => performAction(name, status === 'Suspended' ? 'Active' : 'Suspended')}>{status === 'Suspended' ? 'Restore' : 'Suspend'}</button>}</div></div> })}</div>{adminMessage && <InfoModal message={adminMessage} onClose={() => setAdminMessage('')} />}</div>
  return <div className="dash-content"><div className="welcome-row"><div><span>ADMIN CONSOLE</span><h1>Platform overview</h1><p>Today · Bengaluru</p></div><button className="primary" onClick={exportReport}><Upload size={17} /> Export report</button></div><div className="metric-grid admin-metrics"><div><span>Total customers</span><strong>12,420</strong><small className="up">+8.2% this month</small></div><div><span>Active workers</span><strong>1,284</strong><small>96% verified</small></div><div><span>Completed jobs</span><strong>8,106</strong><small className="up">+12.4% this month</small></div><div><span>Demo revenue</span><strong>₹12.8L</strong><small>Current month</small></div></div><div className="dashboard-grid"><section className="chart-card"><div className="dash-section-title"><h2>Bookings overview</h2><select className="chart-range" value={chartRange} onChange={(event) => setChartRange(event.target.value)}><option value="7">Last 7 days</option><option value="30">Last 30 days</option><option value="90">Last 90 days</option></select></div><div className="chart-bars">{(chartRange === '7' ? [42,68,54,82,76,91,64] : chartRange === '30' ? [48,61,57,76,69,92,79] : [38,62,70,65,84,95,88]).map((height, i) => <div key={i}><span style={{ height: `${height}%` }} /><small>{chartRange === '7' ? ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'][i] : `Week ${i + 1}`}</small></div>)}</div></section><section className="review-card"><div className="dash-section-title"><h2>Needs review</h2><button onClick={() => setNotice('Review queue refreshed')}>Refresh</button></div><button className="review-item review-button" onClick={() => setNotice('Verification queue opened — use Workers in the sidebar to review applications')}><span className="review-icon"><UserCheck /></span><div><strong>Verification applications</strong><small>7 applications pending</small></div><ChevronRight /></button><button className="review-item review-button" onClick={() => setNotice('Dispute queue opened — use Disputes in the sidebar')}><span className="review-icon danger"><AlertTriangle /></span><div><strong>Open disputes</strong><small>3 require attention</small></div><ChevronRight /></button></section></div></div>
}

export default App
