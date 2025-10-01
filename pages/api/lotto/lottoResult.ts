import type { NextApiRequest, NextApiResponse } from 'next'
import { serverSupabase } from '@/lib/serverSupabase'
import { calculateResult } from '@/utils/lottoReward'

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method Not Allowed' })
  }

  try {
    const { lottoId } = req.body
    if (!lottoId) {
      return res.status(400).json({ error: 'lottoId is required' })
    }

    const now = new Date()

    // 1) Lotto 확인
    const { data: lotto, error: lottoError } = await serverSupabase
      .from('Lotto')
      .select('id, icons, luckyIcons, rewards, revealed')
      .eq('id', lottoId)
      .single()

    if (lottoError || !lotto) {
      return res.status(404).json({ error: 'Lotto not found' })
    }

    // 2) 이미 결과가 저장돼 있으면 그대로 반환
    const { data: existing } = await serverSupabase
      .from('LottoResult')
      .select('matchedCount, rewardPoints, timeCompleted')
      .eq('lottoId', lottoId)
      .maybeSingle()

    if (existing) {
      return res.status(200).json(existing)
    }

    // 3) 서버에서 결과 계산
    const { matchedCount, rewardPoints } = calculateResult(
      lotto.icons,
      lotto.luckyIcons,
      lotto.rewards
    )

    // 4) 새 결과 저장
    const { data: result, error: resultError } = await serverSupabase
      .from('LottoResult')
      .insert([
        {
          lottoId,
          matchedCount,
          rewardPoints,
          createdAt: now,
          timeCompleted: now,
        },
      ])
      .select()
      .single()

    if (resultError) throw resultError

    // 5) Lotto 테이블 업데이트
    const { data: updated, error: updateError } = await serverSupabase
      .from('Lotto')
      .update({ revealed: true })
      .eq('id', lottoId)
      .select('id, revealed')
      .single()
  if (updateError) throw updateError
console.log('Updated Lotto:', updated)
    return res.status(200).json(result)
  } catch (e: any) {
    return res.status(500).json({ error: 'server error', detail: e.message })
  }
}
