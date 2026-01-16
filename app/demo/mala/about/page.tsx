// Web Mala - Acerca de
"use client"

import Link from "next/link"

export default function AboutMalaPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <Link href="/demo/mala" className="text-2xl font-bold">Tienda Peor</Link>
            </div>
            <div className="flex items-center space-x-8">
              <Link href="/demo/mala" className="text-gray-700 hover:text-gray-900">
                Inicio
              </Link>
              <Link href="/demo/mala/products" className="text-gray-700 hover:text-gray-900">
                Productos
              </Link>
              <Link href="/demo/mala/about" className="text-gray-700 hover:text-gray-900 font-semibold">
                Acerca de
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-4xl font-bold mb-8">Acerca de</h1>
        <div className="bg-white p-8 rounded-lg shadow">
          <p className="text-lg text-gray-700">Somos una tienda.</p>
        </div>
      </main>
    </div>
  )
}
