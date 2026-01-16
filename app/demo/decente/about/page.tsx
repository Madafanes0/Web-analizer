// Web Decente - Acerca de
"use client"

import Link from "next/link"

export default function AboutDecentePage() {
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
              <Link href="/demo/decente/products" className="text-gray-700 hover:text-gray-900">
                Productos
              </Link>
              <Link href="/demo/decente/about" className="text-gray-700 hover:text-gray-900 font-semibold">
                Acerca de
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h2 className="text-4xl font-bold mb-8">Acerca de Nosotros</h2>
        
        <div className="bg-white p-8 rounded-lg shadow space-y-6">
          <p className="text-lg text-gray-700">
            Somos una tienda comprometida con ofrecer los mejores productos y servicios a nuestros clientes.
          </p>
          
          <h3 className="text-2xl font-semibold mt-8 mb-4">Nuestra Misión</h3>
          <p className="text-gray-700">
            Proporcionar productos de calidad excepcional con un servicio al cliente de primera clase.
          </p>
        </div>
      </main>
    </div>
  )
}
