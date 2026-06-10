const SOURCE_LABELS = {
  PACER_ATRIUM: 'Atrium',
}

const MODE_ICONS = {
  text: '✍️',
  voice: '🎤',
  image: '📸',
  document: '📄',
  idea: '💡',
}

function formatTimestamp(ts) {
  if (!ts) return '—'
  const date = ts.toDate ? ts.toDate() : new Date(ts)
  return date.toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  })
}

export default function ActivityStream({ signals, loading }) {
  if (loading) {
    return (
      <div className="flex items-center justify-center h-full">
        <p className="text-xs" style={{ color: '#151d2e' }}>Listening to campus…</p>
      </div>
    )
  }

  if (signals.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-full gap-2">
        <p className="text-xs" style={{ color: '#151d2e' }}>No signals have arrived yet.</p>
        <p className="text-xs" style={{ color: '#0f1520' }}>Campus intake is open.</p>
      </div>
    )
  }

  return (
    <div className="px-8 py-6 flex flex-col gap-3" style={{ maxWidth: '680px' }}>
      {signals.map(signal => (
        <div
          key={signal.id}
          className="rounded-xl px-5 py-4"
          style={{ background: '#0a0d16', border: '1px solid #111827' }}
        >
          <div className="flex items-center justify-between mb-3">
            <span
              className="text-xs font-semibold tracking-widest uppercase"
              style={{ color: '#1a2d4a', letterSpacing: '0.15em' }}
            >
              Signal Arrived
            </span>
            <span className="text-xs" style={{ color: '#1f2937' }}>
              {formatTimestamp(signal.createdAt)}
            </span>
          </div>

          <div className="flex flex-wrap gap-x-6 gap-y-2">
            <div>
              <p className="text-xs mb-0.5" style={{ color: '#1f2937' }}>source</p>
              <p className="text-sm" style={{ color: '#3b82f6' }}>
                {SOURCE_LABELS[signal.source] || signal.source}
              </p>
            </div>

            <div>
              <p className="text-xs mb-0.5" style={{ color: '#1f2937' }}>mode</p>
              <p className="text-sm" style={{ color: '#4b6080' }}>
                {MODE_ICONS[signal.mode] || ''} {signal.mode || signal.type}
              </p>
            </div>

            {signal.constellation && (
              <div>
                <p className="text-xs mb-0.5" style={{ color: '#1f2937' }}>constellation</p>
                <p className="text-sm" style={{ color: '#a07830' }}>{signal.constellation}</p>
              </div>
            )}

            {signal.destination && (
              <div>
                <p className="text-xs mb-0.5" style={{ color: '#1f2937' }}>destination</p>
                <p className="text-sm" style={{ color: '#4b5563' }}>{signal.destination}</p>
              </div>
            )}

            <div>
              <p className="text-xs mb-0.5" style={{ color: '#1f2937' }}>status</p>
              <span
                className="text-xs px-2 py-0.5 rounded-full"
                style={{
                  background: '#1a1008',
                  color: '#8b6620',
                  border: '1px solid #3a2808',
                }}
              >
                {signal.status}
              </span>
            </div>
          </div>

          {signal.text && (
            <div className="mt-3 pt-3" style={{ borderTop: '1px solid #0f1520' }}>
              <p className="text-xs leading-relaxed" style={{ color: '#2d3a50' }}>
                {signal.text.length > 160 ? signal.text.slice(0, 160) + '…' : signal.text}
              </p>
            </div>
          )}
        </div>
      ))}
    </div>
  )
}
