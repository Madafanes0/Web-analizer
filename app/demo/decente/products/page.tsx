// Web Decente - Productos
"use client"

import Link from "next/link"

export default function ProductsDecentePage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <Link href="/demo/decente" className="text-2xl font-bold">Mi Tienda</Link>
            </div>
            <div className="flex items-center space-x-8">
              <Link href="/demo/decente" className="text-gray-700 hover:text-gray-900">
                Inicio
              </Link>
              <Link href="/demo/decente/products" className="text-gray-700 hover:text-gray-900 font-semibold">
                Productos
              </Link>
              <Link href="/demo/decente/about" className="text-gray-700 hover:text-gray-900">
                Acerca de
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h2 className="text-4xl font-bold mb-8">Nuestros Productos</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="bg-white p-6 rounded-lg shadow">
              <div className="h-48 bg-gray-200 rounded mb-4"></div>
              <h3 className="text-xl font-semibold mb-2">Producto {i}</h3>
              <p className="text-gray-600 mb-4">Descripción del producto {i}</p>
              <button className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700">
                Agregar al Carrito
              </button>
            </div>
          ))}
        </div>
      </main>
    </div>
  )
}
