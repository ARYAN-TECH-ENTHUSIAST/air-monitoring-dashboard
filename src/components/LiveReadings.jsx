import React from 'react'

function getColorFor(key, value) {
  const thresholds = {
    sox: [50, 100],
    nox: [50, 100],
    co: [5, 10],
    pm: [60, 120],
    voc: [200, 400]
  }
  const [t1, t2] = thresholds[key] || [50, 100]
  if (value <= t1) return 'green'
  if (value <= t2) return 'yellow'
  return 'red'
}

export default function LiveReadings({ reading }) {
  return (
    <div className="live-grid">
      {Object.entries(reading).filter(([k]) => k !== 'time').map(([k, v]) => (
        <div key={k} className="reading-card" style={{ borderLeft: `6px solid ${getColorFor(k, v)}` }}>
          <div className="reading-key">{k.toUpperCase()}</div>
          <div className="reading-value">{v}</div>
        </div>
      ))}

      <div className="reading-card time">
        <div className="reading-key">TIME</div>
        <div className="reading-value">{reading.time}</div>
      </div>
    </div>
  )
}
