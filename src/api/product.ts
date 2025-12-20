import { neon } from '@neondatabase/serverless';

export default async function handler(req: any, res: any) {
  const sql = neon(process.env.POSTGRES_URL!);

  if (req.method === 'GET') {
    try {
      // Fetch products from your new database table
      const products = await sql`SELECT * FROM products ORDER BY id ASC`;
      return res.status(200).json(products);
    } catch (error) {
      return res.status(500).json({ error: 'Failed to fetch products' });
    }
  }
}