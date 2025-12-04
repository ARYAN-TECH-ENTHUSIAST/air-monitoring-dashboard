import React, { useState } from 'react'
import PollutantForm from './components/PollutantForm'
import LiveReadings from './components/LiveReadings'
import HistoryTable from './components/HistoryTable'

export default function App() {
  const [latest, setLatest] = useState(null)
  const [history, setHistory] = useState([])

  function addReading(data) {
    const entry = { ...data, time: new Date().toLocaleString() }
    setLatest(entry)
    setHistory(prev => [entry, ...prev])
  }

  return (
    <div className="container">
      <h1>Air Pollution Monitoring Dashboard</h1>

      <section className="card">
        <h2>Submit Reading</h2>
        <PollutantForm onSubmit={addReading} />
      </section>

      <section className="card">
        <h2>Live Readings</h2>
        {latest ? <LiveReadings reading={latest} /> : <p>No readings yet</p>}
      </section>

      <section className="card">
        <h2>History</h2>
        <HistoryTable history={history} />
      </section>
    </div>
  )
}

