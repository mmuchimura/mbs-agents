import { NextApiRequest, NextApiResponse } from 'next'

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  // Protected endpoint (admin only) to cleanup expired reserved orders
  return res.status(501).json({ error: 'Not implemented - cleanup-expired' })
}
