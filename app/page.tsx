import React from 'react'

export default function Home() {
  return (
    <div>
      <section className="py-12">
        <h2 className="text-3xl font-bold">Mates para programadores</h2>
        <p className="mt-2 text-slate-600">Tienda online de mates y accesorios pensados para desarrolladores.</p>
      </section>

      <section className="mt-8">
        <h3 className="text-2xl font-semibold">Destacados</h3>
        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="border p-4">Producto ejemplo</div>
          <div className="border p-4">Producto ejemplo</div>
          <div className="border p-4">Producto ejemplo</div>
        </div>
      </section>
    </div>
  )
}
