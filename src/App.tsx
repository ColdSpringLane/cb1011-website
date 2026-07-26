import { useState, useEffect } from 'react'
import CBTechsSection from './CBTechs'
import schematicHero from './assets/CB1011_Schematic_Preview.png'

function App() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { name: 'Mission', href: '#mission' },
    { name: 'Sensors', href: '#sensors' },
    { name: 'Telemetry', href: '#telemetry' },
    { name: 'App', href: '#app' },
    { name: 'Security', href: '#security' },
    { name: 'Tech', href: '#tech' },
    { name: 'CBTechs', href: '#cbtechs' },
  ]

  return (
    <div className="min-h-screen bg-transparent">
      {/* Navbar */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/95 backdrop-blur shadow-sm text-slate-700' : 'bg-transparent text-white'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <a href="#" className={`text-2xl font-extrabold tracking-tight ${scrolled ? 'text-ranch-700' : 'text-white'}`}>CB1011</a>
            <div className="hidden md:flex items-center space-x-8">
              {navLinks.map((link) => (
                <a key={link.name} href={link.href} className={`text-sm font-medium transition-colors ${scrolled ? 'text-slate-600 hover:text-ranch-600' : 'text-white/90 hover:text-ranch-300'}`}>
                  {link.name}
                </a>
              ))}
            </div>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-sky-950 via-slate-900 to-ranch-900" />
        <div className="absolute inset-0 -z-10 opacity-30 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-tangerine-400 via-transparent to-transparent" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="max-w-3xl">
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-white/10 border border-white/10 text-ranch-300 text-sm font-medium mb-6">
                <span>Live STM32 telemetry + Supabase cloud</span>
              </div>
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold text-white tracking-tight leading-tight mb-6">
                CB1011 <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-tangerine-400 to-ranch-400">
                  Ranch Intelligence
                </span>
              </h1>
              <p className="text-lg sm:text-xl text-slate-300 mb-8 leading-relaxed">
                A fully integrated drone platform built for ranchers, farmers, and land managers. 
                Real-time sensor telemetry, AI-powered insights, and a mobile command center in one system.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a href="#sensors" className="px-6 py-3 text-center font-semibold text-slate-900 bg-white/95 rounded-xl hover:bg-slate-100 transition-colors">
                  Explore the Sensors
                </a>
                <a href="#app" className="px-6 py-3 text-center font-semibold text-white border border-white/20 rounded-xl hover:bg-white/10 transition-colors">
                  See the Mobile App
                </a>
              </div>
            </div>

            <div className="hidden lg:flex items-center justify-center" style={{ perspective: '1000px' }}>
              <img
                src={schematicHero}
                alt="CB1011 schematic"
                className="w-full max-w-md rounded-2xl border-2 border-tangerine-500/50 shadow-[0_0_40px_rgba(249,115,22,0.5)] drop-shadow-[0_0_30px_rgba(14,165,233,0.5)] animate-spin-3d"
                style={{ transformStyle: 'preserve-3d' }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section id="mission" className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-6">What is CB1011?</h2>
              <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                CB1011 is a smart ranch drone system designed to give operators complete situational awareness.
                It combines an STM32-powered flight controller, a sensor payload for environment and livestock monitoring,
                a Python AI backend, and a React Native mobile app for control and visualization.
              </p>
              <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                Every telemetry frame is streamed from the STM32 over UART, processed by a Python backend,
                batched into Supabase for retention, and visualized live in the mobile app.
              </p>
              <ul className="space-y-3">
                {[
                  'Real-time telemetry streaming',
                  'AI chatbot (SantraAI) for ranch insights',
                  'Live map, weather, and drone subsystems',
                  'Face ID and secure drone security controls',
                ].map((item) => (
                  <li key={item} className="flex items-center text-slate-700">
                    <span className="w-2 h-2 rounded-full bg-ranch-500 mr-3" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-white/95 rounded-2xl shadow-xl border border-slate-100 p-8">
              <h3 className="text-xl font-bold text-slate-900 mb-4">System Architecture</h3>
              <div className="space-y-4">
                {[
                  { label: 'STM32 Flight Controller', desc: 'Sensors + telemetry over UART' },
                  { label: 'Python Backend', desc: 'Flask + SantraAI + Supabase ingest' },
                  { label: 'Supabase Cloud', desc: 'Auth + sensor_readings database' },
                  { label: 'React Native App', desc: 'Expo + live telemetry UI' },
                ].map((layer) => (
                  <div key={layer.label} className="flex items-start p-4 rounded-xl bg-slate-50/95">
                    <div className="w-10 h-10 rounded-lg bg-ranch-100 text-ranch-700 flex items-center justify-center font-bold text-sm mr-4">
                      {layer.label[0]}
                    </div>
                    <div>
                      <div className="font-semibold text-slate-900">{layer.label}</div>
                      <div className="text-sm text-slate-600">{layer.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sensors */}
      <section id="sensors" className="py-20 bg-white/95">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">Sensor Payload</h2>
            <p className="text-lg text-slate-600">
              The drone carries a multi-sensor array that streams environmental, navigational, and livestock data in real time.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { name: 'BMP180', desc: 'Barometric pressure and altitude estimation', status: 'status_bmp' },
              { name: 'MPU6050 IMU', desc: '6-axis accelerometer and gyroscope for flight stability', status: 'status_imu' },
              { name: 'HX711', desc: 'Load cell amplifier for weight measurement', status: 'status_weight' },
              { name: 'HC-SR04', desc: 'Ultrasonic distance sensing for obstacle avoidance', status: 'status_ultrasonic' },
              { name: 'TF-Luna LiDAR', desc: 'Precision distance and altitude LiDAR', status: 'status_lidar' },
              { name: 'MLX90640', desc: 'Thermal imaging and obstacle counting', field: 'obstacle_count' },
              { name: 'SPS30', desc: 'Particulate matter sensor for air quality (PM2.5 / PM10)', field: 'pm25' },
              { name: 'Disease Camera', desc: 'Computer vision for disease detection and severity scoring', field: 'disease_detected' },
              { name: 'STM32 Link', desc: 'Telemetry bridge status and last-read timestamp', field: 'stm32_connected' },
            ].map((sensor) => (
              <div key={sensor.name} className="p-6 rounded-2xl bg-slate-50/95 border border-slate-100 hover:border-ranch-300 transition-colors">
                <h3 className="text-lg font-bold text-slate-900 mb-2">{sensor.name}</h3>
                <p className="text-sm text-slate-600">{sensor.desc}</p>
                {(sensor as any).status && (
                  <div className="mt-3 text-xs font-medium text-ranch-700">Telemetry field: {(sensor as any).status}</div>
                )}
                {(sensor as any).field && (
                  <div className="mt-3 text-xs font-medium text-ranch-700">Telemetry field: {(sensor as any).field}</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Telemetry */}
      <section id="telemetry" className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-6">Live Telemetry Pipeline</h2>
              <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                The STM32 streams JSON telemetry over UART at 115200 baud. The Python backend reads each frame,
                validates it, and queues it for efficient batch insertion into Supabase.
              </p>
              <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                Telemetry is batched (up to 20 rows or every 30 seconds) to stay within the Supabase free tier.
                A background cleanup worker deletes records older than 7 days, keeping storage predictable.
              </p>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { label: 'Poll Interval', value: '0.5s' },
                  { label: 'Batch Size', value: '20 rows' },
                  { label: 'Flush Interval', value: '30s' },
                  { label: 'Retention', value: '7 days' },
                ].map((stat) => (
                  <div key={stat.label} className="p-4 bg-white/95 rounded-xl shadow-sm border border-slate-100">
                    <div className="text-sm text-slate-500">{stat.label}</div>
                    <div className="text-2xl font-bold text-ranch-700">{stat.value}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-slate-900 rounded-2xl p-6 overflow-x-auto">
              <pre className="text-sm text-green-400 font-mono">
{`{
  "sensor_id": "drone-01",
  "temperature": 24.5,
  "humidity": 62.0,
  "altitude": 142.0,
  "accel_x": 0.12,
  "accel_y": -0.03,
  "accel_z": 9.81,
  "gyro_x": 1.2,
  "gyro_y": 0.4,
  "gyro_z": -0.1,
  "ultrasonic_cm": 87.4,
  "lidar_cm": 145.2,
  "obstacle_count": 3,
  "pm25": 12.0,
  "stm32_connected": true,
  "stm32_last_read": "2026-07-25T07:15:00Z"
}`}
              </pre>
            </div>
          </div>
        </div>
      </section>

      {/* Mobile App */}
      <section id="app" className="py-20 bg-white/95">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">Mobile Command Center</h2>
            <p className="text-lg text-slate-600">
              Built with React Native and Expo, the CB1011 app gives the operator full control and awareness from anywhere.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: 'Secure Login', desc: 'Email/password or Face ID biometric sign-in with Supabase Auth.' },
              { title: 'Live Map', desc: 'GPS position, weather overlay, and animated compass heading.' },
              { title: 'Drone Status', desc: 'Real-time subsystem health for IMU, LiDAR, ultrasonic, air quality, and motors.' },
              { title: 'SantraAI Chat', desc: 'Conversational AI about weather, animal health, water, weight, and diseases.' },
              { title: 'General Settings', desc: 'Dark mode, notifications, Face ID, and Drone Security modules.' },
              { title: 'Battery Levels', desc: 'Visual battery percentage and subsystem power monitoring.' },
              { title: 'Telemetry Stream', desc: 'Live numeric readouts pushed from the Python backend.' },
              { title: 'Emergency Stop', desc: 'One-tap motor cut and return-to-ground control.' },
            ].map((feature) => (
              <div key={feature.title} className="p-6 rounded-2xl bg-slate-50/95 border border-slate-100">
                <h3 className="text-lg font-bold text-slate-900 mb-2">{feature.title}</h3>
                <p className="text-sm text-slate-600">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Security */}
      <section id="security" className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              <div className="bg-slate-900 rounded-2xl p-8 text-white">
                <h3 className="text-2xl font-bold mb-6">Drone Security Module</h3>
                <div className="space-y-4">
                  {[
                    'Flight Lock — prevent unauthorized takeoff',
                    'Geofence — keep the drone inside a safe boundary',
                    'Return-to-Home on Signal Loss',
                    'Motor Lock When Idle',
                    'Encrypt Flight Logs',
                    'Emergency Stop — immediate land and cut motors',
                  ].map((item) => (
                    <div key={item} className="flex items-center p-3 rounded-lg bg-white/5">
                      <span className="w-2 h-2 rounded-full bg-ranch-400 mr-3" />
                      <span className="text-slate-200">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-6">Built for Safety</h2>
              <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                Security is built into every layer. The app supports Face ID biometric login and persistent sessions via AsyncStorage.
              </p>
              <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                The Drone Security module in General Settings gives the operator granular control over flight behavior,
                motor state, geofencing, and emergency procedures — all persisted locally for immediate response.
              </p>
              <a href="#tech" className="inline-flex items-center text-ranch-700 font-semibold hover:text-ranch-800">
                See the security stack
                <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Tech Stack */}
      <section id="tech" className="py-20 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Technology Stack</h2>
            <p className="text-lg text-slate-300">
              CB1011 is built with modern, cross-platform technologies designed for reliability and rapid iteration.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { category: 'Frontend', items: ['React Native', 'Expo', 'TypeScript'] },
              { category: 'Backend', items: ['Python Flask', 'SantraAI', 'OpenCV'] },
              { category: 'Hardware', items: ['STM32 MCU', 'UART 115200', 'Multi-sensor array'] },
              { category: 'Cloud', items: ['Supabase Auth', 'Supabase REST', 'Row Level Security'] },
              { category: 'Styling', items: ['Tailwind CSS', 'Vite', 'Java HTTP Server'] },
              { category: 'Data', items: ['JSON telemetry', 'Batch insert', '7-day retention'] },
              { category: 'Security', items: ['Face ID', 'Biometric session', 'AsyncStorage'] },
              { category: 'Deployment', items: ['Vite build', 'Java static server', 'cb1011.com'] },
            ].map((stack) => (
              <div key={stack.category} className="p-6 rounded-2xl bg-white/5 border border-white/10">
                <h3 className="text-lg font-bold text-ranch-400 mb-3">{stack.category}</h3>
                <ul className="space-y-2">
                  {stack.items.map((item) => (
                    <li key={item} className="text-sm text-slate-300">{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CBTechsSection />

      {/* Footer / CTA */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-6">Ready to fly CB1011?</h2>
          <p className="text-lg text-slate-600 mb-8">
            Connect your STM32, launch the Python backend, open the Expo app, and start monitoring your land in real time.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a href="#sensors" className="px-8 py-4 text-lg font-semibold text-white bg-ranch-600 rounded-xl hover:bg-ranch-700 transition-colors">
              Explore Sensors
            </a>
            <a href="https://github.com/ColdSpringLane/cb1011" target="_blank" rel="noopener noreferrer" className="px-8 py-4 text-lg font-semibold text-slate-700 bg-white/95 border border-slate-200 rounded-xl hover:bg-slate-50/95 transition-colors">
              View on GitHub
            </a>
          </div>
          <p className="mt-12 text-sm text-slate-500">
            Domain: cb1011.com · Built for ColdSpringLane · Powered by STM32, Python, Supabase, and React Native
          </p>
        </div>
      </section>
    </div>
  )
}

export default App
