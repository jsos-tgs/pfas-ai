import areas from '../../../../data/risk_areas.json'

export const dynamic = 'force-static'

export async function GET() {
  return Response.json({ areas })
}
