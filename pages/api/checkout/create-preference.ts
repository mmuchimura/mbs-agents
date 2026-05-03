import { NextApiRequest, NextApiResponse } from 'next'

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' })

  // Stub: validate payload and create order reserved in DB, then create MercadoPago preference
  // Implementation will use supabaseAdmin and mercadopago SDK
  return res.status(501).json({ error: 'Not implemented - create-preference' })
}
