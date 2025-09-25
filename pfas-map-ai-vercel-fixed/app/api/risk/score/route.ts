import points from '../../../../data/points.json'

export const dynamic = 'force-static'

function distanceKm(a: [number, number], b: [number, number]) {
  const R = 6371;
  const toRad = (x: number) => x * Math.PI / 180;
  const dLat = toRad(b[1]-a[1]);
  const dLon = toRad(b[0]-a[0]);
  const lat1 = toRad(a[1]);
  const lat2 = toRad(b[1]);
  const aa = Math.sin(dLat/2)**2 + Math.sin(dLon/2)**2 * Math.cos(lat1) * Math.cos(lat2);
  return 2 * R * Math.asin(Math.sqrt(aa));
}

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url)
  const lng = parseFloat(searchParams.get('lng') || '0')
  const lat = parseFloat(searchParams.get('lat') || '0')

  let best = { dist: Number.POSITIVE_INFINITY, risk: 0 }
  for (const p of points as any[]) {
    const coords: [number, number] = p.location.coordinates
    const d = distanceKm([lng, lat], coords)
    if (d < best.dist) {
      best = { dist: d, risk: p.metrics?.pfas_total_ngl ?? 0 }
    }
  }
  // Simple scoring: decay by distance (<=10km full, then linear down to 0 at 100km)
  const proximity = Math.max(0, 1 - Math.max(0, best.dist - 10) / 90)
  const score = Math.round(Math.min(100, (best.risk || 0) * proximity))

  return Response.json({ score, nearest_km: Math.round(best.dist*10)/10 })
}
