'use client'
import dynamic from 'next/dynamic'
import { useEffect, useState } from 'react'

const Map = dynamic(() => import('./components/Map'), { ssr: false })

export default function HomePage() {
  const [score, setScore] = useState<number | null>(null)

  useEffect(() => {
    // Example: call risk score for Paris center
    fetch('/api/risk/score?lng=2.33&lat=48.86').then(r => r.json()).then(d => setScore(d.score))
  }, [])

  return (
    <div className="mapContainer">
      <Map />
      <div className="legend">
        <div style={{fontWeight:700, marginBottom:6}}>Indice de risque PFAS</div>
        <div className="legendRow"><span className="badge" style={{background:'#00B050'}}></span>Faible</div>
        <div className="legendRow"><span className="badge" style={{background:'#FFD700'}}></span>Modéré</div>
        <div className="legendRow"><span className="badge" style={{background:'#FF8C00'}}></span>Élevé</div>
        <div className="legendRow"><span className="badge" style={{background:'#FF0000'}}></span>Critique</div>
        {score !== null && <div style={{marginTop:8}}>Score à Paris: <b>{score}</b>/100</div>}
      </div>
    </div>
  )
}
