import React from 'react'

type Props = { params: { slug: string } }

export default async function ProductPage({ params }: Props) {
  const { slug } = params
  // TODO: fetch product by slug from Supabase
  return (
    <div>
      <h2 className="text-2xl font-bold">Producto: {slug}</h2>
      <p className="mt-4">Detalle del producto (pendiente de integrar con Supabase)</p>
      <div className="mt-6">
        <button className="px-4 py-2 bg-blue-600 text-white rounded">Añadir al carrito</button>
      </div>
    </div>
  )
}
