import React from 'react'

export default function HistoryTable({ history }) {
  if (!history || history.length === 0) return <p>No prior readings</p>

  return (
    <div className="history-wrapper">
      <table className="history-table">
        <thead>
          <tr>
            <th>Time</th>
            <th>SOx</th>
            <th>NOx</th>
            <th>CO</th>
            <th>PM</th>
            <th>VOC</th>
          </tr>
        </thead>
        <tbody>
          {history.map((r, i) => (
            <tr key={i}>
              <td>{r.time}</td>
              <td>{r.sox}</td>
              <td>{r.nox}</td>
              <td>{r.co}</td>
              <td>{r.pm}</td>
              <td>{r.voc}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
