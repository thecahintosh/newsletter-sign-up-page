import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { email } = req.body;
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ error: 'Invalid email' });
  }

  try {
    const subscriber = await prisma.subscriber.create({ data: { email } });
    return res.status(200).json({ message: 'Subscribed successfully!', subscriber });
  } catch (err) {
    if (err.code === 'P2002') {
      return res.status(400).json({ error: 'Email already subscribed' });
    }
    return res.status(500).json({ error: 'Something went wrong' });
  }
}
