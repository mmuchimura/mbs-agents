import React from 'react'

export default async function ShopPage() {
  // Server component: in future, fetch products from Supabase
  return (
    <div>
      <h2 className="text-2xl font-bold">Tienda</h2>
      <p className="mt-2 text-slate-600">Listado de productos</p>
      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="border p-4">Producto A</div>
        <div className="border p-4">Producto B</div>
        <div className="border p-4">Producto C</div>
      </div>
    </div>
  )
}
