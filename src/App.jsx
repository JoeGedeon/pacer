import { useState, useEffect } from 'react'
import ActivityStream from './components/ActivityStream'
import { subscribeToIntake } from './lib/intake'

export default function App() {
  const [signals, setSignals] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const unsubscribe = subscribeToIntake(incoming => {
      setSignals(incoming)
      setLoading(false)
    })
    return unsubscribe
  }, [])

  return (
    <div
      className="flex flex-col h-screen overflow-hidden"
      style={{ background: '#07090f', color: '#dde3f0' }}
    >
      <header
        className="flex items-center justify-between px-8 py-5 border-b shrink-0"
        style={{ borderColor: '#111827' }}
      >
        <div>
          <p
            className="text-xs font-bold tracking-widest uppercase"
            style={{ color: '#1d4ed8', letterSpacing: '0.2em' }}
          >
            PACER
          </p>
          <p className="text-xs mt-0.5" style={{ color: '#1f2937' }}>
            Pattern · Adaptive · Cognition · Execution · Resonance
          </p>
        </div>
        <div className="flex items-center gap-2">
          <div
            className="w-1.5 h-1.5 rounded-full"
            style={{ background: signals.length > 0 ? '#1d4ed8' : '#1f2937' }}
          />
          <p className="text-xs" style={{ color: '#1f2937' }}>
            {loading ? 'Connecting…' : `${signals.length} signal${signals.length !== 1 ? 's' : ''} in intake`}
          </p>
        </div>
      </header>

      <main className="flex-1 overflow-y-auto">
        <ActivityStream signals={signals} loading={loading} />
      </main>
    </div>
  )
}
