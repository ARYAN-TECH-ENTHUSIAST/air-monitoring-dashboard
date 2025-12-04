import React, { useState } from 'react'

const initial = { sox: '', nox: '', co: '', pm: '', voc: '' }

export default function PollutantForm({ onSubmit }) {
  const [data, setData] = useState(initial)

  function handleChange(e) {
    const { name, value } = e.target
    if (value === '' || /^[0-9]*\.?[0-9]*$/.test(value)) {
      setData(prev => ({ ...prev, [name]: value }))
    }
  }

  function handleSubmit(e) {
    e.preventDefault()
    const parsed = Object.fromEntries(
      Object.entries(data).map(([k, v]) => [k, v === '' ? 0 : Number(v)])
    )
    onSubmit(parsed)
    setData(initial)
  }

  return (
    <form onSubmit={handleSubmit} className="form-grid">
      <label>
        SOx
        <input name="sox" value={data.sox} onChange={handleChange} placeholder="SOx (µg/m³)" />
      </label>

      <label>
        NOx
        <input name="nox" value={data.nox} onChange={handleChange} placeholder="NOx (µg/m³)" />
      </label>

      <label>
        CO
        <input name="co" value={data.co} onChange={handleChange} placeholder="CO (ppm)" />
      </label>

      <label>
        PM
        <input name="pm" value={data.pm} onChange={handleChange} placeholder="PM (µg/m³)" />
      </label>

      <label>
        VOC
        <input name="voc" value={data.voc} onChange={handleChange} placeholder="VOC (ppb)" />
      </label>

      <div className="form-actions">
        <button type="submit">Submit Reading</button>
      </div>
    </form>
  )
}
