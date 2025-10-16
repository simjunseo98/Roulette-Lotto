import type { NextApiRequest, NextApiResponse } from 'next'
import { serverSupabase } from '@/lib/serverSupabase'
import { getLuckyIcons, getSlotIcons } from '@/utils/iconPull'
import { generateRewards } from '@/utils/lottoReward';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method Not Allowed' })
  }
  try {
    // 1) 테이블에서 미공개 복권이 있는지 확인
    const { data: existing } = await serverSupabase
      .from('Lotto')
      .select('id, icons, luckyIcons, rewards')
      .eq('revealed', false)
      .order('createdAt', { ascending: false })
      .maybeSingle()

      // 2) 있으면 기존 복권 반환
    if (existing) {
      return res.status(200).json({
        lottoId: existing.id,
        icons: existing.icons,
        luckyIcons: existing.luckyIcons,
        rewards: existing.rewards,
      })
    }
    // 아이콘&리워드 추출
    const icons = await getSlotIcons();
    const luckyIcons = await getLuckyIcons();
    const rewards = await generateRewards(icons.length);

    // 3) 새 복권 생성 후 반환
    const { data, error } = await serverSupabase
      .from('Lotto')
      .insert([
        {
          icons,
          luckyIcons,
          rewards,
          revealed: false,
          createdAt: new Date(),
        },
      ])
      .select('id')
      .single()

    if (error) throw error
    return res.status(200).json({ lottoId: data.id as string, icons, luckyIcons, rewards })
  } catch (e: any) {
    return res.status(500).json({ error: 'server error', detail: e.message })
  }
}
