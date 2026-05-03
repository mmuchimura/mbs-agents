import './globals.css'
import React from 'react'

export const metadata = {
  title: 'MatesDev - Tienda',
  description: 'Venta de mates para programadores'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>
        <header className="border-b py-4 px-6">
          <div className="max-w-5xl mx-auto flex items-center justify-between">
            <h1 className="font-bold">MatesDev</h1>
            <nav>
              <a href="/shop" className="mr-4">Tienda</a>
              <a href="/cart">Carrito</a>
            </nav>
          </div>
        </header>
        <main className="max-w-5xl mx-auto p-6">{children}</main>
        <footer className="border-t py-6 mt-12 text-center text-sm">© MatesDev</footer>
      </body>
    </html>
  )
}
