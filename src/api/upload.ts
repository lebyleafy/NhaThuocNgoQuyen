import { put } from '@vercel/blob';

export default async function handler(req: any, res: any) {
  if (req.method === 'POST') {
    const file = req.body; // File sent as binary or multipart
    const filename = req.query.filename || 'prescription.jpg';

    const blob = await put(filename, file, {
      access: 'public',
      addRandomSuffix: true, // Prevents name collisions
    });

    return res.status(200).json(blob);
  }
}