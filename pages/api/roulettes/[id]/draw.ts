//spin 함수 호출 후 결과 인덱스를 추출 하는 핸들러
import type { NextApiRequest, NextApiResponse } from 'next';
import { prisma } from '@/lib/prisma';
import { weightedPick } from '@/utils/weightedPick';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', ['POST']);
    return res.status(405).json({ error: 'Method Not Allowed' });
  }
  const id = Number(req.query.id);
  if (Number.isNaN(id)) return res.status(400).json({ error: 'invalid id' });

  try {
    const roulette = await prisma.roulette.findUnique({
      where: { id },
      select: { id: true, segments: true },
    });
    if (!roulette) return res.status(404).json({ error: 'not found' });

    const segments = await prisma.segment.findMany({
      where: { rouletteId: id },
      orderBy: { id: 'asc' },
    });
    if (!Array.isArray(segments) || segments.length === 0) {
      return res.status(422).json({ error: 'segments empty' });
    }

    const weights = segments.map((s) => s.weight ?? 1);
    const index = weightedPick(weights);
    const segment = segments[index];

    const saved = await prisma.result.create({
      data: {
        rouletteId: id,
        segmentId: segment.id,
        index,
        label: segment.label,
        // userId: ... (인증 붙이면 추가)
      },
      select: { id: true, rouletteId: true, index: true, label: true, createdAt: true },
    });

    return res.status(200).json({
      resultId: saved.id,
      rouletteId: saved.rouletteId,
      index: saved.index,
      label: saved.label,
      segment,
      createdAt: saved.createdAt,
    });
  } catch (e: any) {
    console.error('POST /roulettes/:id/draw error', e);
    return res.status(500).json({ error: 'server error', detail: e.message });
  }
}
