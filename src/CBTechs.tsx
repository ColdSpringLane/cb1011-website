import { useState, useEffect, FormEvent, ChangeEvent } from 'react'
import L from 'leaflet'
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'

type SOP = {
  id: string
  title: string
  updated: string
  sections: { heading: string; body: string; table?: { headers: string[]; rows: string[][] } }[]
}

type Ranch = {
  name: string
  location: string
  country: string
  region: string
  acres: number
  lat: number
  lng: number
  status: 'Pilot site' | 'Active evaluation' | 'Planned rollout'
  notes: string
}

const SOPS: SOP[] = [
  {
    id: 'electricity',
    title: 'Electricity on the Ranch',
    updated: 'Jul 2026',
    sections: [
      { heading: 'Scope', body: 'This SOP covers safe generation, distribution, and storage of electrical power for the CB1011 charging station, ground-station laptop, and ranch outbuildings.' },
      { heading: 'Charging Station Setup', body: 'Install chargers on a dry, level surface with a GFCI-protected outlet. Use the supplied fireproof LiPo bag for storage and never leave batteries charging unattended. Label each circuit and keep a fire extinguisher within 3 meters.' },
      { heading: 'Solar and Backup Power', body: 'Solar banks should feed a charge controller before the inverter. Monitor battery voltage daily and isolate any swollen or damaged packs immediately. Ground all equipment to the ranch earth bus.' },
    ],
  },
  {
    id: 'sensor-overview',
    title: 'Sensor Overview',
    updated: 'Jul 2026',
    sections: [
      { heading: 'Sensor Inventory', body: 'CB1011 carries BMP180, MPU6050 IMU, HX711 load cell, HC-SR04 ultrasonic, TF-Luna LiDAR, MLX90640 thermal camera, and SPS30 particulate sensor. Each sensor has a dedicated telemetry field and pre-flight check.' },
      { heading: 'Calibration', body: 'Zero the HX711 before each flight with an empty payload tray. Verify LiDAR ground truth against a tape measure at 1 meter, 5 meters, and 10 meters. Confirm the MPU6050 is level on a known flat surface.' },
      { heading: 'Maintenance', body: 'Clean optical windows with a microfiber cloth, inspect connectors for corrosion, and replace cables showing wear. Update the status fields in the mobile app after every pre-flight checklist.' },
    ],
  },
  {
    id: 'ai-math',
    title: 'AI Math',
    updated: 'Jul 2026',
    sections: [
      { heading: 'Telemetry Processing', body: 'SantraAI normalizes incoming telemetry into a fixed window, computes moving averages, and flags anomalies that exceed two standard deviations from the rolling mean.' },
      { heading: 'Severity Scoring', body: 'Disease and anomaly scores range from 0 to 100. Scores below 30 are green, 30 to 70 are yellow and require review, and above 70 trigger an alert to the operator.' },
      { heading: 'Batch and Retention', body: 'Telemetry is buffered into batches of 20 records or 30 seconds. Old records are removed after 7 days, ensuring the database stays within the Supabase free tier.' },
    ],
  },
  {
    id: 'about-santraai',
    title: 'About SantraAI',
    updated: 'Jul 2026',
    sections: [
      { heading: 'Purpose', body: 'SantraAI is a conversational assistant for ranch operators. It translates telemetry, weather data, and imagery into plain-language answers about livestock, crops, and equipment.' },
      { heading: 'Capabilities', body: 'Operators can ask about weather trends, animal health, water availability, weight estimates, disease severity, and flight recommendations. SantraAI does not issue direct flight commands.' },
      { heading: 'Integration', body: 'The AI layer is hosted by the Python Flask backend and consumed by the React Native chat screen. Responses are streamed as JSON and rendered as text or simple charts.' },
    ],
  },
  {
    id: 'backend-follow-ups',
    title: 'Back End Functionality Follow Ups',
    updated: 'Jul 2026',
    sections: [
      { heading: 'Service Responsibilities', body: 'The Flask service reads UART frames, validates JSON, batches rows into Supabase, exposes telemetry endpoints, and runs a cleanup worker every hour.' },
      { heading: 'Follow-Up Checklist', body: 'Monitor batch insert latency, verify Supabase Row Level Security rules, review log rotation, and confirm the cleanup worker is deleting records older than 7 days.' },
      { heading: 'Deployment Notes', body: 'Run the backend as a systemd service on the ground station. Expose port 5003 behind a firewall and use the health endpoint for uptime monitoring.' },
    ],
  },
  {
    id: 'app-functions',
    title: 'CB1011 App Functions and Work',
    updated: 'Jul 2026',
    sections: [
      { heading: 'Core Modules', body: 'The mobile app includes Secure Login, Live Map, Drone Status, SantraAI Chat, General Settings, Battery Levels, Telemetry Stream, and Emergency Stop.' },
      { heading: 'Typical Workflow', body: 'Log in, connect to the Python backend, review telemetry on the map, chat with SantraAI about conditions, adjust Drone Security settings, and press Emergency Stop if a fault occurs.' },
      { heading: 'Session and Security', body: 'Sessions are stored in AsyncStorage and can be protected by Face ID or a PIN. Flight logs are encrypted on the device before backup.' },
    ],
  },
  {
    id: 'drone-expenditure',
    title: 'Drone Expenditure',
    updated: 'Jul 2026',
    sections: [
      { heading: 'Bill of Materials', body: 'Major costs include the 450mm carbon-fiber frame, four 2212 brushless motors, 30A ESCs, 10-inch propellers, the STM32 flight controller, sensor payload, battery, radio, and thermal camera.' },
      { heading: 'Operating Costs', body: 'Budget for LiPo replacement cycles, propeller replacement, ground-station data plan, Supabase usage, and scheduled maintenance labor.' },
      { heading: 'Build Cost Spreadsheet', body: 'A line-item summary of the money spent to build and prepare the first CB1011 unit.', table: { headers: ['Item', 'Qty', 'Unit Cost', 'Total'], rows: [['Frame (450mm carbon-fiber)', '1', '$120', '$120'], ['2212 brushless motors', '4', '$25', '$100'], ['30A ESC', '4', '$18', '$72'], ['10-inch propellers', '8', '$5', '$40'], ['STM32 flight controller', '1', '$65', '$65'], ['Sensor payload (BMP180, MPU6050, HX711, HC-SR04, TF-Luna, MLX90640, SPS30)', '1', '$210', '$210'], ['5200mAh LiPo battery', '2', '$55', '$110'], ['Telemetry radio', '1', '$45', '$45'], ['Thermal camera', '1', '$85', '$85'], ['Charging station', '1', '$140', '$140'], ['Ground station laptop', '1', '$800', '$800'], ['Assembly and testing labor', '40h', '$25', '$1000'], ['Supabase/cloud (first year)', '1', '$120', '$120'], ['Subtotal', '-', '-', '$2,907'], ['Contingency (10%)', '-', '-', '$291'], ['Grand Total', '-', '-', '$3,198']] } },
      { heading: 'Return on Investment', body: 'CB1011 reduces fence-check labor, speeds livestock counts, detects disease early, and improves water-tank monitoring. Payback is typically measured in reduced labor hours and avoided losses.' },
    ],
  },
  {
    id: 'investor-portfolio',
    title: 'Investor Portfolio',
    updated: 'Jul 2026',
    sections: [
      { heading: 'Milestones', body: 'The project has moved from concept to a working prototype, pilot flights, a React Native app, a cloud backend, and field tests across multiple ranch environments.' },
      { heading: 'Market Opportunity', body: 'Ranch monitoring, precision agriculture, and large land management all need affordable aerial intelligence. CB1011 targets small to mid-size ranches with low operating overhead.' },
      { heading: 'Traction and Roadmap', body: 'The platform has logged more than 40 flight hours and is under evaluation at ranches around the world. The roadmap includes fleet management, autonomous waypoints, and third-party API partnerships.' },
    ],
  },
  {
    id: 'weather-research',
    title: 'Weather Research on Ranches',
    updated: 'Jul 2026',
    sections: [
      { heading: 'Why Weather Matters', body: 'Wind, temperature, and humidity affect flight safety, battery life, and animal behavior. Micro-climates across a ranch can vary significantly even on the same day.' },
      { heading: 'Data Sources', body: 'CB1011 uses on-drone BMP180 pressure and SPS30 particulate readings alongside external weather APIs and historical NOAA archives for trend analysis.' },
      { heading: 'Operational Limits', body: 'Do not fly in sustained winds above 25 km/h, during precipitation, or when lightning is within 10 kilometers. Ground the drone immediately if conditions degrade.' },
    ],
  },
]

const RANCHES: Ranch[] = [
  { name: 'Cold Spring Lane', location: 'Texas Hill Country', country: 'USA', region: 'North America', acres: 12500, lat: 30.0, lng: -99.0, status: 'Pilot site', notes: 'Primary CB1011 test ranch; cattle and wildlife monitoring across rolling oak pasture.' },
  { name: 'Bar B Ranch', location: 'Eastern Montana', country: 'USA', region: 'North America', acres: 28000, lat: 47.5, lng: -106.0, status: 'Active evaluation', notes: 'High-altitude flights and thermal livestock counts on open range.' },
  { name: 'Lazy T Ranch', location: 'Central Queensland', country: 'Australia', region: 'Oceania', acres: 45000, lat: -23.5, lng: 145.0, status: 'Active evaluation', notes: 'Drought-season water-point and fence inspections across dry rangeland.' },
  { name: 'Estancia El Cielo', location: 'Buenos Aires Province', country: 'Argentina', region: 'South America', acres: 32000, lat: -37.0, lng: -58.0, status: 'Planned rollout', notes: 'Cattle grazing and pasture-health monitoring on Pampas grassland.' },
  { name: 'Karoo Horizon', location: 'Northern Cape', country: 'South Africa', region: 'Africa', acres: 56000, lat: -30.0, lng: 21.0, status: 'Planned rollout', notes: 'Semi-arid range management and predator awareness over vast Karoo scrub.' },
  { name: 'Highland Drovers', location: 'Scottish Highlands', country: 'UK', region: 'Europe', acres: 8200, lat: 57.0, lng: -5.0, status: 'Pilot site', notes: 'Hilly terrain navigation and sheep flock tracking in wet, windy conditions.' },
  { name: 'Ganges Greens', location: 'Uttar Pradesh', country: 'India', region: 'Asia', acres: 6500, lat: 27.0, lng: 80.0, status: 'Planned rollout', notes: 'Dairy and crop-edge monitoring near the Ganges plain.' },
  { name: 'Pampas Norte', location: 'Sao Paulo State', country: 'Brazil', region: 'South America', acres: 24000, lat: -22.0, lng: -48.0, status: 'Active evaluation', notes: 'Tropical humidity and disease-spread modeling in mixed cattle and crop land.' },
  { name: 'Namib Outpost', location: 'Khomas Region', country: 'Namibia', region: 'Africa', acres: 95000, lat: -22.5, lng: 17.0, status: 'Planned rollout', notes: 'Large-scale fence and water-tank surveys in arid southern Africa.' },
]

const REGIONS = ['All', ...new Set(RANCHES.map((ranch) => ranch.region))]
const APP_STORE_URL = 'https://apps.apple.com/search?term=CB1011'

const ranchIcon = L.divIcon({
  className: 'bg-transparent',
  html: `<div style='width:18px;height:18px;background:#f97316;border-radius:50%;border:2px solid white;box-shadow:0 2px 4px rgba(0,0,0,0.25)'></div>`,
  iconSize: [18, 18],
  iconAnchor: [9, 9],
})

function statusClasses(status: Ranch['status']) {
  switch (status) {
    case 'Pilot site':
      return 'bg-ranch-100 text-ranch-800'
    case 'Active evaluation':
      return 'bg-sky-100 text-sky-800'
    case 'Planned rollout':
      return 'bg-amber-100 text-amber-800'
    default:
      return 'bg-slate-100 text-slate-800'
  }
}

export default function CBTechsSection() {
  const [activeTab, setActiveTab] = useState<'sops' | 'ranches' | 'download'>(() => {
    try {
      const saved = localStorage.getItem('cbtechs-tab')
      return (['sops', 'ranches', 'download'].includes(saved || '') ? saved : 'sops') as 'sops' | 'ranches' | 'download'
    } catch {
      return 'sops'
    }
  })
  const [selectedSop, setSelectedSop] = useState<string>(() => {
    try {
      return localStorage.getItem('cbtechs-sop') || SOPS[0].id
    } catch {
      return SOPS[0].id
    }
  })
  const [sopSearch, setSopSearch] = useState('')
  const [ranchSearch, setRanchSearch] = useState('')
  const [regionFilter, setRegionFilter] = useState('All')
  const [owner, setOwner] = useState<string | null>(null)
  const [loginForm, setLoginForm] = useState({ username: '', password: '' })

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    setOwner(loginForm.username.trim() || 'Ranch Owner')
  }

  const signOut = () => {
    setOwner(null)
    setLoginForm({ username: '', password: '' })
  }

  useEffect(() => {
    try {
      localStorage.setItem('cbtechs-tab', activeTab)
    } catch {
      // storage may be unavailable
    }
  }, [activeTab])

  useEffect(() => {
    try {
      localStorage.setItem('cbtechs-sop', selectedSop)
    } catch {
      // storage may be unavailable
    }
  }, [selectedSop])

  const filteredSops = SOPS.filter((sop) => sop.title.toLowerCase().includes(sopSearch.toLowerCase()))
  const activeSop = SOPS.find((sop) => sop.id === selectedSop) || SOPS[0]

  const filteredRanches = RANCHES.filter((ranch) => {
    const matchesSearch = `${ranch.name} ${ranch.location} ${ranch.country}`.toLowerCase().includes(ranchSearch.toLowerCase())
    const matchesRegion = regionFilter === 'All' || ranch.region === regionFilter
    return matchesSearch && matchesRegion
  })

  if (!owner) {
    return (
      <section id='cbtechs' className='py-20 lg:py-28'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          <div className='grid lg:grid-cols-2 gap-12 items-center'>
            <div>
              <h2 className='text-3xl sm:text-4xl font-bold text-slate-900 mb-4'>CBTechs</h2>
              <p className='text-lg text-slate-600 leading-relaxed'>
                Ranch owner portal for SOPs, build details, and the global ranch network. Sign in to continue.
              </p>
            </div>
            <div className='bg-white/95 rounded-2xl shadow-xl border border-slate-100 p-8'>
              <h3 className='text-xl font-bold text-slate-900 mb-4'>Ranch Owner Login</h3>
              <form onSubmit={handleSubmit} className='space-y-4'>
                <div>
                  <label htmlFor='cbtechs-username' className='block text-sm font-medium text-slate-700 mb-1'>Username</label>
                  <input
                    id='cbtechs-username'
                    type='text'
                    value={loginForm.username}
                    onChange={(e: ChangeEvent<HTMLInputElement>) => setLoginForm((f) => ({ ...f, username: e.target.value }))}
                    className='w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-ranch-500 focus:border-transparent outline-none'
                    placeholder='ranch username'
                  />
                </div>
                <div>
                  <label htmlFor='cbtechs-password' className='block text-sm font-medium text-slate-700 mb-1'>Password</label>
                  <input
                    id='cbtechs-password'
                    type='password'
                    value={loginForm.password}
                    onChange={(e: ChangeEvent<HTMLInputElement>) => setLoginForm((f) => ({ ...f, password: e.target.value }))}
                    className='w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-ranch-500 focus:border-transparent outline-none'
                    placeholder='********'
                  />
                </div>
                <button
                  type='submit'
                  className='w-full px-4 py-2 text-sm font-semibold text-white bg-ranch-600 rounded-lg hover:bg-ranch-700 transition-colors'
                >
                  Sign In
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section id='cbtechs' className='py-20 lg:py-28 bg-white/95'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='mb-10 flex flex-col md:flex-row md:items-center md:justify-between gap-4'>
          <div>
            <h2 className='text-3xl sm:text-4xl font-bold text-slate-900 mb-2'>CBTechs</h2>
            <p className='text-lg text-slate-600'>Welcome, {owner}. Ranch Owner Resource Center — SOPs and global ranch network.</p>
          </div>
          <button
            onClick={signOut}
            className='px-4 py-2 text-sm font-semibold text-slate-700 bg-white/95 border border-slate-200 rounded-lg hover:bg-slate-50/95 transition-colors'
          >
            Sign Out
          </button>
        </div>

        <div className='flex flex-wrap gap-3 mb-8'>
          <button
            onClick={() => setActiveTab('sops')}
            className={`px-5 py-2.5 rounded-lg text-sm font-semibold transition-colors ${activeTab === 'sops' ? 'bg-ranch-600 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'}`}
          >
            SOP Library
          </button>
          <button
            onClick={() => setActiveTab('ranches')}
            className={`px-5 py-2.5 rounded-lg text-sm font-semibold transition-colors ${activeTab === 'ranches' ? 'bg-ranch-600 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'}`}
          >
            Global Ranch Network
          </button>
          <button
            onClick={() => setActiveTab('download')}
            className={`px-5 py-2.5 rounded-lg text-sm font-semibold transition-colors ${activeTab === 'download' ? 'bg-ranch-600 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'}`}
          >
            Get the App
          </button>
        </div>

        {activeTab === 'sops' ? (
          <div className='grid lg:grid-cols-3 gap-8 items-start'>
            <div className='lg:col-span-1 space-y-4'>
              <input
                type='text'
                value={sopSearch}
                onChange={(e: ChangeEvent<HTMLInputElement>) => setSopSearch(e.target.value)}
                placeholder='Search SOPs...'
                className='w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-ranch-500 focus:border-transparent outline-none'
              />
              <div className='space-y-2'>
                {filteredSops.map((sop) => (
                  <button
                    key={sop.id}
                    onClick={() => setSelectedSop(sop.id)}
                    className={`w-full text-left px-4 py-3 rounded-xl border transition-colors ${selectedSop === sop.id ? 'bg-ranch-50 border-ranch-300' : 'bg-white/95 border-slate-100 hover:border-ranch-300'}`}
                  >
                    <div className='font-semibold text-slate-900 text-sm'>{sop.title}</div>
                    <div className='text-xs text-slate-500'>Updated {sop.updated}</div>
                  </button>
                ))}
              </div>
            </div>

            <div className='lg:col-span-2'>
              <div className='bg-white/95 rounded-2xl shadow-sm border border-slate-200 p-8'>
                <div className='flex items-center justify-between mb-6'>
                  <div>
                    <h3 className='text-2xl font-bold text-slate-900'>{activeSop.title}</h3>
                    <p className='text-sm text-slate-500'>Last updated {activeSop.updated}</p>
                  </div>
                  <span className='px-3 py-1 rounded-full text-xs font-semibold bg-ranch-100 text-ranch-800'>SOP</span>
                </div>
                <div className='space-y-6'>
                  {activeSop.sections.map((section, idx) => (
                    <div key={idx}>
                      <h4 className='text-lg font-semibold text-slate-900 mb-2'>{section.heading}</h4>
                      <p className='text-slate-600 leading-relaxed mb-4'>{section.body}</p>
                      {section.table && (
                        <div className='overflow-x-auto rounded-xl border border-slate-200'>
                          <table className='min-w-full text-sm'>
                            <thead className='bg-slate-50/95'>
                              <tr>
                                {section.table.headers.map((header, hIdx) => (
                                  <th key={hIdx} className={`px-4 py-3 text-left font-semibold text-slate-700 border-b border-slate-200 ${hIdx > 0 ? 'text-right' : ''}`}>{header}</th>
                                ))}
                              </tr>
                            </thead>
                            <tbody>
                              {section.table.rows.map((row, rIdx) => (
                                <tr key={rIdx} className={rIdx === section.table!.rows.length - 1 ? 'bg-slate-50/95 font-semibold' : ''}>
                                  {row.map((cell, cIdx) => (
                                    <td key={cIdx} className={`px-4 py-3 border-b border-slate-100 text-slate-600 ${cIdx > 0 ? 'text-right' : ''}`}>{cell}</td>
                                  ))}
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ) : activeTab === 'ranches' ? (
          <div className='space-y-6'>
            <div className='flex flex-col sm:flex-row gap-4'>
              <input
                type='text'
                value={ranchSearch}
                onChange={(e: ChangeEvent<HTMLInputElement>) => setRanchSearch(e.target.value)}
                placeholder='Search ranches...'
                className='flex-1 px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-ranch-500 focus:border-transparent outline-none'
              />
              <select
                value={regionFilter}
                onChange={(e: ChangeEvent<HTMLSelectElement>) => setRegionFilter(e.target.value)}
                className='px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-ranch-500 focus:border-transparent outline-none bg-white/95'
              >
                {REGIONS.map((region) => (
                  <option key={region} value={region}>{region}</option>
                ))}
              </select>
            </div>

            {filteredRanches.length === 0 ? (
              <p className='text-slate-600'>No ranches match your search.</p>
            ) : (
              <>
                <div className='h-[500px] w-full rounded-2xl border border-slate-200 overflow-hidden z-0'>
                  <MapContainer center={[20, 0]} zoom={2} scrollWheelZoom={false} worldCopyJump={true} className='h-full w-full'>
                    <TileLayer
                      attribution='&copy; OpenStreetMap contributors'
                      url='https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png'
                    />
                    {filteredRanches.map((ranch) => (
                      <Marker key={ranch.name} position={[ranch.lat, ranch.lng]} icon={ranchIcon}>
                        <Popup>
                          <div className='p-1'>
                            <div className='font-semibold text-slate-900'>{ranch.name}</div>
                            <div className='text-sm text-slate-600'>{ranch.location}, {ranch.country}</div>
                          </div>
                        </Popup>
                      </Marker>
                    ))}
                  </MapContainer>
                </div>

                <div className='grid md:grid-cols-2 lg:grid-cols-3 gap-6'>
                  {filteredRanches.map((ranch) => (
                    <div key={ranch.name} className='p-6 rounded-2xl bg-slate-50/95 border border-slate-100'>
                      <div className='flex items-start justify-between mb-3'>
                        <h3 className='text-lg font-bold text-slate-900'>{ranch.name}</h3>
                        <span className={`px-2 py-1 rounded-full text-xs font-semibold ${statusClasses(ranch.status)}`}>{ranch.status}</span>
                      </div>
                      <p className='text-sm text-slate-600 mb-1'>{ranch.location}</p>
                      <p className='text-sm text-slate-500 mb-4'>{ranch.country} · {ranch.region}</p>
                      <div className='grid grid-cols-2 gap-4 mb-4'>
                        <div>
                          <div className='text-xs text-slate-500'>Acres</div>
                          <div className='font-semibold text-slate-900'>{ranch.acres.toLocaleString()}</div>
                        </div>
                        <div>
                          <div className='text-xs text-slate-500'>Status</div>
                          <div className='font-semibold text-slate-900'>{ranch.status}</div>
                        </div>
                      </div>
                      <p className='text-sm text-slate-600 leading-relaxed'>{ranch.notes}</p>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        ) : (
          <div className='bg-white/95 rounded-2xl shadow-sm border border-slate-200 p-8 max-w-2xl mx-auto text-center'>
            <h3 className='text-2xl font-bold text-slate-900 mb-4'>Get the CB1011 App</h3>
            <p className='text-slate-600 mb-6 leading-relaxed'>
              Download the CB1011 Ranch Intelligence app for iOS to get live telemetry, ranch maps, SantraAI chat, and drone security controls in your pocket.
            </p>
            <a
              href={APP_STORE_URL}
              target='_blank'
              rel='noopener noreferrer'
              className='inline-flex items-center gap-2 px-6 py-3 text-white bg-ranch-600 rounded-xl hover:bg-ranch-700 transition-colors font-semibold'
            >
              <svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 384 512' className='w-5 h-5 fill-current' aria-hidden='true'>
                <path d='M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4.7 194.9 4.7 265.1c0 21.2 4.8 42.9 13.1 65 19.6 49.2 72.4 132.8 123.1 134.2 17.6.3 26.7-12.7 50.4-12.7 23.2 0 31.6 12.7 50.4 12.7 50.4-.8 99.3-65.7 118.1-115.9-74.6-35.2-62.8-115.2 61.7-137.9zM233.2 87.4c20.6-24.8 34.9-59.2 31.1-93.6-30.2 1.2-66.7 20.1-88.4 44.9-19.1 22.4-35.8 58.2-31.3 91.9 33.1 2.6 66.8-16.5 88.6-43.2z'/>
              </svg>
              Download on the App Store
            </a>
          </div>
        )}
      </div>
    </section>
  )
}
