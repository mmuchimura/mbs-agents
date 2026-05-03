import React from 'react'

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <html>
      <body>
        <div className="max-w-5xl mx-auto p-6">
          <header className="mb-6">
            <h1 className="text-xl font-bold">Admin - MatesDev</h1>
          </header>
          <main>{children}</main>
        </div>
      </body>
    </html>
  )
}
