import { NextApiRequest, NextApiResponse } from 'next'

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  // MercadoPago webhook endpoint stub
  // Validate signature and process payment events
  console.log('mercadopago webhook received', req.method)
  res.status(200).send('ok')
}
