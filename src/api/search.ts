import { neon } from '@neondatabase/serverless';

export default async function handler(req: any, res: any) {
  const sql = neon(process.env.POSTGRES_URL!);
  const query = req.query.q; // e.g., /api/search?q=panadol

  try {
    const results = await sql`
      SELECT * FROM medicines 
      WHERE name ILIKE ${'%' + query + '%'}
      OR category ILIKE ${'%' + query + '%'}
    `;
    return res.status(200).json(results);
  } catch (error) {
    return res.status(500).json({ error: 'Search failed' });
  }
}