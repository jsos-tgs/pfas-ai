import points from '../../../data/points.json'

export const dynamic = 'force-static' // build-time static on Vercel

export async function GET() {
  return Response.json({ points })
}
