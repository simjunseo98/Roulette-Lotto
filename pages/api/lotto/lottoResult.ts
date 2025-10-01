import type { NextApiRequest, NextApiResponse } from 'next'
import { serverSupabase } from '@/lib/serverSupabase'

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method Not Allowed' })
  }
  try {
    const { lottoId, matchedCount, rewardPoints } = req.body
    const now = new Date();

    const { error: resultError } = await serverSupabase.from('LottoResult').insert([
      {
        lottoId,
        matchedCount,
        rewardPoints,
        createdAt: now,
        timeCompleted: now,
      },
    ])
    if (resultError) throw resultError

    await serverSupabase
      .from('Lotto')
      .update({ revealed: true, timeCompleted: now })
      .eq('id', lottoId)

    return res.status(200).json({ success: true })
  } catch (e: any) {
    return res.status(500).json({ error: 'server error', detail: e.message })
  }
}
