
import type { NextApiRequest, NextApiResponse } from 'next'
import { weightedPick } from '@/utils/weightedPick'
import { serverSupabase } from '@/lib/serverSupabase'

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method Not Allowed' })
  }
  try {
    const { id } = req.query
    const rouletteId = Number(id)
    if (Number.isNaN(rouletteId)) {
      return res.status(400).json({ error: 'invalid id' })
    }

    // 1) Roulette 존재 확인
    const { data: Roulette, error: rouletteError } = await serverSupabase
      .from('Roulette')
      .select("id, title, createdAt")
      .eq("id", rouletteId)
      .single()
    if (rouletteError || !Roulette) {
      return res.status(404).json({ error: 'roulette not found' })
    }

    // 2) Segment 목록 불러오기
    const { data: segments, error: segError } = await serverSupabase
      .from('Segment')
      .select('id, label, weight')
      .eq('rouletteId', rouletteId)
      .order('id', { ascending: true })

    if (segError) throw segError
    if (!segments || segments.length === 0) {
      return res.status(422).json({ error: 'segments empty' })
    }

    // 3) Weighted random pick
    const index = weightedPick(segments.map((s) => s.weight ?? 1))
    const segment = segments[index]

    // 4) Result 저장
    const { data: saved, error: insertError } = await serverSupabase
      .from('Result')
      .insert([
        {
          rouletteId,
          segmentId: segment.id,
          index,
          label: segment.label,
        },
      ])
      .select('id, rouletteId, segmentId, index, label, createdAt')
      .single()
    if (insertError) throw insertError

    // 5) 응답
    return res.status(200).json({
      resultId: saved.id,
      rouletteId: saved.rouletteId,
      segmentId: saved.segmentId,
      index: saved.index,
      label: saved.label,
      createdAt: saved.createdAt,
      segment,
    })
  } catch (e: any) {
    return res.status(500).json({ error: 'server error', detail: e.message })
  }
}
