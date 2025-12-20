import { put } from '@vercel/blob';
import { neon } from '@neondatabase/serverless';

export default async function handler(req: any, res: any) {
  if (req.method !== 'POST') return res.status(405).send('Method Not Allowed');
  
  const sql = neon(process.env.POSTGRES_URL!);

  try {
    const blob = await put(req.query.filename as string, req, {
      access: 'public',
    });

    // Save the record to the database
    await sql`INSERT INTO prescriptions (file_url) VALUES (${blob.url})`;
    
    return res.status(200).json(blob);
  } catch (error) {
  const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred';
  return res.status(500).json({ error: errorMessage });
}
}