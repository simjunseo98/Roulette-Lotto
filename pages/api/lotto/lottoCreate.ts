import type { NextApiRequest, NextApiResponse } from 'next'
import { serverSupabase } from '@/lib/serverSupabase'

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method Not Allowed' })
  }
  try {
    const { icons, luckyIcons, rewards } = req.body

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
    return res.status(200).json({ lottoId: data.id })
  } catch (e: any) {
    return res.status(500).json({ error: 'server error', detail: e.message })
  }
}
