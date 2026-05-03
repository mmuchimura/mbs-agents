import React from 'react'

export default function ThankYouPage({ searchParams }: { searchParams?: { orderId?: string } }) {
  return (
    <div>
      <h2 className="text-2xl font-bold">Gracias por tu compra</h2>
      <p className="mt-2">Tu pedido {searchParams?.orderId ?? ''} fue recibido. Verifica tu correo para más información.</p>
    </div>
  )
}
