// api/login.ts
import { neon } from '@neondatabase/serverless';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

export default async function handler(req: any, res: any) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  // 1. Validate Environment Variables
  const databaseUrl = process.env.DATABASE_URL;
  const jwtSecret = process.env.JWT_SECRET;

  if (!databaseUrl || !jwtSecret) {
    console.error("Missing environment variables");
    return res.status(500).json({ message: 'Server configuration error' });
  }

  const { username, password } = req.body;

  try {
    // 2. Connect to Neon (databaseUrl is now guaranteed to be a string)
    const sql = neon(databaseUrl);

    // 3. Find user
    const users = await sql`SELECT * FROM admin_page WHERE username = ${username}`;
    const user = users[0];

    if (!user) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    // 4. Verify Password
    const isValid = await bcrypt.compare(password, user.password_hash);
    
    if (!isValid) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    // 5. Create Token
    const token = jwt.sign(
      { userId: user.id, username: user.username },
      jwtSecret,
      { expiresIn: '1d' }
    );

    return res.status(200).json({ token, username: user.username });

  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: 'Internal Server Error' });
  }
}