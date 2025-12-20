import { neon } from '@neondatabase/serverless';

export default async function handler(req: any, res: any) {
  const sql = neon(process.env.POSTGRES_URL!);

  // GET: Fetch all medicines
  if (req.method === 'GET') {
    try {
      const products = await sql`SELECT * FROM medicines ORDER BY id DESC`;
      return res.status(200).json(products);
    } catch (error) {
      return res.status(500).json({ error: 'Database error' });
    }
  }

  // POST: Add new medicine (Admin function)
  if (req.method === 'POST') {
    try {
      const { name, category, price, image_url } = req.body;
      await sql`
        INSERT INTO medicines (name, category, price, image_url)
        VALUES (${name}, ${category}, ${price}, ${image_url})
      `;
      return res.status(200).json({ message: 'Added successfully' });
    } catch (error) {
      return res.status(500).json({ error: 'Failed to add medicine' });
    }
  }
}