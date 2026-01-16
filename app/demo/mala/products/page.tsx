// Web Mala - Productos
"use client"

import Link from "next/link"

export default function ProductsMalaPage() {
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
              <Link href="/demo/mala/products" className="text-gray-700 hover:text-gray-900 font-semibold">
                Productos
              </Link>
              <Link href="/demo/mala/about" className="text-gray-700 hover:text-gray-900">
                Acerca de
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-4xl font-bold mb-8">Productos</h1>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[1, 2].map((i) => (
            <div key={i} className="bg-white p-6 rounded-lg shadow">
              <div className="h-48 bg-gray-200 rounded mb-4"></div>
              <h1 className="text-xl font-semibold mb-2">Producto {i}</h1>
              <button className="w-full bg-gray-500 text-gray-300 py-2 px-4 rounded-md">
                Comprar
              </button>
            </div>
          ))}
        </div>
      </main>
    </div>
  )
}
