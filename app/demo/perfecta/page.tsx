// Web Perfecta - Página principal
"use client"

import Link from "next/link"

export default function DemoPerfectaPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm" role="navigation" aria-label="Navegación principal">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <Link href="/demo/perfecta" className="text-2xl font-bold" aria-label="DreamStore - Inicio">
                DreamStore
              </Link>
            </div>
            <div className="flex items-center space-x-8" role="menubar">
              <Link 
                href="/demo/perfecta" 
                className="text-gray-700 hover:text-gray-900 transition-colors"
                aria-current="page"
              >
                Inicio
              </Link>
              <Link 
                href="/demo/perfecta/products" 
                className="text-gray-700 hover:text-gray-900 transition-colors"
              >
                Productos
              </Link>
              <Link 
                href="/demo/perfecta/about" 
                className="text-gray-700 hover:text-gray-900 transition-colors"
              >
                Acerca de
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section - Optimizado */}
      <section className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-24" aria-labelledby="hero-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 id="hero-heading" className="text-5xl md:text-6xl font-bold mb-6">
            La tienda que convierte visitantes en clientes
          </h1>
          <p className="text-xl md:text-2xl mb-10 text-blue-100">
            Envío en 24h • Garantía total • Soporte humano 24/7
          </p>
          <img 
            src="/placeholder.jpg" 
            className="mx-auto mb-10 rounded-lg shadow-2xl"
            alt="Hero image - Productos destacados de DreamStore"
            loading="lazy"
            width={800}
            height={400}
          />
          <button 
            className="bg-white text-blue-600 px-10 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-all shadow-lg hover:shadow-xl transform hover:scale-105"
            aria-label="Ver productos destacados"
          >
            Ver Productos Top
          </button>
        </div>
      </section>

      {/* Features Section - Optimizado */}
      <section className="py-20" aria-labelledby="features-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 id="features-heading" className="text-4xl font-bold mb-12 text-center">
            Más vendidos
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <article className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition-shadow">
              <h3 className="text-2xl font-semibold mb-4">Rápido</h3>
              <p className="text-gray-600">Entrega express en 24 horas</p>
            </article>
            <article className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition-shadow">
              <h3 className="text-2xl font-semibold mb-4">Seguro</h3>
              <p className="text-gray-600">Pago seguro con encriptación SSL</p>
            </article>
            <article className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition-shadow">
              <h3 className="text-2xl font-semibold mb-4">Confiable</h3>
              <p className="text-gray-600">Más de 120,000 clientes satisfechos</p>
            </article>
          </div>
        </div>
      </section>

      <footer className="bg-gray-900 text-white py-12" role="contentinfo">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p>&copy; 2024 DreamStore. Todos los derechos reservados.</p>
        </div>
      </footer>
    </div>
  )
}
