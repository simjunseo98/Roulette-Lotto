import type { NextApiRequest, NextApiResponse } from 'next';
import { prisma } from '@/lib/prisma';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', ['GET']);
    return res.status(405).json({ error: 'Method Not Allowed' });
  }
  const id = Number(req.query.id);
  if (Number.isNaN(id)) return res.status(400).json({ error: 'invalid id' });

  try {
    const roulette = await prisma.roulette.findUnique({
      where: { id },
      select: { id: true, segments: true, createdAt: true },
    });
    const segments = await prisma.segment.findMany({
      where: { rouletteId: id },
      orderBy: { id: 'asc' },
    });
    if (!roulette) return res.status(404).json({ error: 'not found' });
    return res.status(200).json({ ...roulette, segments });
  } catch (e: any) {
    console.error('GET /roulettes/[id] error', e);
    return res.status(500).json({ error: 'server error', detail: e.message });
  }
}
