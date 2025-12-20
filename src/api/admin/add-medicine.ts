import { put } from '@vercel/blob';
import { neon } from '@neondatabase/serverless';

export default async function handler(req: any, res: any) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const sql = neon(process.env.POSTGRES_URL!);
  
  try {
    const { name, category, price, discount, imageFile, filename } = req.body;

    // 1. Upload image to Vercel Blob
    const blob = await put(filename, imageFile, {
      access: 'public',
      addRandomSuffix: true,
    });

    // 2. Insert medicine data into Postgres using the Blob URL
    await sql`
      INSERT INTO medicines (name, category, price, discount, image_url)
      VALUES (${name}, ${category}, ${price}, ${discount}, ${blob.url})
    `;

    return res.status(200).json({ message: 'Medicine added successfully!', url: blob.url });
  } catch (error) {
    return res.status(500).json({ error: 'Failed to add medicine' });
  }
}