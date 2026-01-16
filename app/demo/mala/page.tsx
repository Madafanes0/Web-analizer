// Web Mala - Página principal
"use client"

import Link from "next/link"

export default function DemoMalaPage() {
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
              <Link href="/demo/mala/about" className="text-gray-700 hover:text-gray-900">
                Acerca de
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero - Problemas: Sin alt, múltiples H1, mal contraste */}
      <section className="bg-gray-400 text-gray-600 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold mb-4">Bienvenido</h1>
          <h1 className="text-4xl font-bold mb-4">Tienda Peor</h1>
          <img src="/placeholder.jpg" className="mx-auto mb-8" />
          <button className="bg-gray-500 text-gray-300 px-8 py-3 rounded-lg">
            Click aquí
          </button>
        </div>
      </section>

      {/* Features - Problema: Múltiples H1 */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold mb-8">Características</h1>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-lg shadow">
              <h1 className="text-xl font-semibold mb-2">Rápido</h1>
              <p>Entrega lenta</p>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-gray-800 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p>&copy; 2024 Tienda Peor</p>
        </div>
      </footer>
    </div>
  )
}
