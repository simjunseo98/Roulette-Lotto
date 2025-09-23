
import type { NextApiRequest, NextApiResponse } from 'next'
import { createClient } from '@supabase/supabase-js'
import { weightedPick } from '@/utils/weightedPick'


// 서버 전용 Supabase 클라이언트
const serverSupabase = createClient(
  process.env.SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
)
console.log("🔑 SUPABASE_URL =", process.env.SUPABASE_URL)
console.log("🔑 SUPABASE_SERVICE_ROLE_KEY exists =", !!process.env.SUPABASE_SERVICE_ROLE_KEY)

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
   console.log("🔥 [API/draw] 호출됨 - method:", req.method)

  if (req.method !== 'POST') {
    console.warn("⚠️ 잘못된 메서드 요청:", req.method)
    return res.status(405).json({ error: 'Method Not Allowed' })
  }

  try {
     console.log("📥 req.body =", req.body)
    const { id } = req.query
    const rouletteId = Number(id)
 console.log("🎯 변환된 rouletteId =", rouletteId)
    if (Number.isNaN(rouletteId)) {
      return res.status(400).json({ error: 'invalid id' })
    }

    // 1) Roulette 존재 확인
    const { data: roulette, error: rouletteError } = await serverSupabase
      .from('Roulette')
      .select("id, title, createdAt")
      .eq("id", rouletteId)
      .single()
 console.log("📦 Roulette query 결과:", roulette, "에러:", rouletteError)
    if (rouletteError || !roulette) {
      console.warn("⚠️ Roulette not found, id =", rouletteId)
      return res.status(404).json({ error: 'roulette not found' })
    }

    // 2) Segment 목록 불러오기
    console.log("🔎 Segment 불러오기 시작 - rouletteId =", rouletteId)
    const { data: segments, error: segError } = await serverSupabase
      .from('"Segment"')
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
console.log("🎲 랜덤 선택 결과 index =", index, "segment =", segment)
    // 4) Result 저장
    const { data: saved, error: insertError } = await serverSupabase
      .from('"Result"')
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
console.log("📦 Result insert 결과:", saved, "에러:", insertError)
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
    console.error('❌ API error:', e)
    return res.status(500).json({ error: 'server error', detail: e.message })
  }
}
