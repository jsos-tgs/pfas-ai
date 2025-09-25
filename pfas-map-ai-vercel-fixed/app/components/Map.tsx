'use client'
import { useEffect, useRef, useState } from 'react'
import maplibregl, { Map } from 'maplibre-gl'
import 'maplibre-gl/dist/maplibre-gl.css'
import { colorForRisk } from '../lib/colors'

type PFASPoint = {
  _id?: string
  source: string
  location: { type: 'Point', coordinates: [number, number] } // [lng, lat]
  metrics?: { pfas_total_ngl?: number, pfoa_ngl?: number, pfos_ngl?: number }
  sampleDate?: string
  quality?: string
}

export default function MapView(){
  const mapRef = useRef<HTMLDivElement>(null)
  const mapObj = useRef<Map | null>(null)
  const tooltipRef = useRef<HTMLDivElement | null>(null)
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    if (!mapRef.current) return
    const map = new maplibregl.Map({
      container: mapRef.current,
      style: {
        version: 8,
        sources: {
          'raster-tiles': {
            type: 'raster',
            tiles: [
              'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            ],
            tileSize: 256,
            attribution: '&copy; OpenStreetMap contributors'
          }
        },
        layers: [
          { id: 'osm', type: 'raster', source: 'raster-tiles' }
        ]
      },
      center: [2.33, 48.86],
      zoom: 5
    })
    mapObj.current = map

    map.on('load', async () => {
      setLoaded(true)
      const res = await fetch('/api/points')
      const data = await res.json()
      const features = (data.points as PFASPoint[]).map(p => ({
        type: 'Feature',
        geometry: p.location,
        properties: {
          source: p.source,
          risk: p.metrics?.pfas_total_ngl ?? 0,
          sampleDate: p.sampleDate ?? 'n/a'
        }
      }))
      const fc = { type: 'FeatureCollection', features }
      map.addSource('pfas', { type: 'geojson', data: fc as any })

      map.addLayer({
        id: 'pfas-circles',
        type: 'circle',
        source: 'pfas',
        paint: {
          'circle-radius': [
            'interpolate', ['linear'], ['zoom'],
            3, 3,
            8, 6,
            12, 8
          ],
          'circle-color': [
            'case',
            ['>=', ['get','risk'], 75], '#FF0000',
            ['>=', ['get','risk'], 50], '#FF8C00',
            ['>=', ['get','risk'], 25], '#FFD700',
            '#00B050'
          ],
          'circle-opacity': 0.85,
          'circle-stroke-width': 1,
          'circle-stroke-color': '#222'
        }
      })

      // Tooltip
      const tooltip = document.createElement('div')
      tooltip.className = 'tooltip'
      tooltip.style.display = 'none'
      document.body.appendChild(tooltip)
      tooltipRef.current = tooltip

      map.on('mousemove', 'pfas-circles', (e) => {
        const f = e.features?.[0]
        if (!f || !tooltipRef.current) return
        const risk = f.properties?.risk ?? 0
        tooltipRef.current.innerHTML = `<b>Risque (ng/L):</b> ${risk}<br/><b>Source:</b> ${f.properties?.source}<br/><b>Date:</b> ${f.properties?.sampleDate}`
        tooltipRef.current.style.display = 'block'
        tooltipRef.current.style.left = (e.point.x + 12) + 'px'
        tooltipRef.current.style.top = (e.point.y + 12) + 'px'
      })
      map.on('mouseleave', 'pfas-circles', () => {
        if (tooltipRef.current) tooltipRef.current.style.display = 'none'
      })
    })

    return () => {
      map.remove()
      if (tooltipRef.current) {
        document.body.removeChild(tooltipRef.current)
        tooltipRef.current = null
      }
    }
  }, [])

  return <div ref={mapRef} className="mapContainer" aria-label="Carte PFAS" />
}
