// Web Perfecta - Productos (Versión mejorada)
"use client"

import Link from "next/link"
import { useState } from "react"

const products = [
  {
    id: "product-1",
    name: "Producto Premium 1",
    description: "Descripción detallada del producto premium con características destacadas y beneficios únicos",
    price: "$299.99",
    rating: 4.9,
    reviews: 1247,
    image: "/placeholder.jpg",
    badge: "Más Vendido"
  },
  {
    id: "product-2",
    name: "Producto Premium 2",
    description: "Descripción detallada del producto premium con características destacadas y beneficios únicos",
    price: "$249.99",
    rating: 4.8,
    reviews: 892,
    image: "/placeholder.jpg",
    badge: "Nuevo"
  },
  {
    id: "product-3",
    name: "Producto Premium 3",
    description: "Descripción detallada del producto premium con características destacadas y beneficios únicos",
    price: "$199.99",
    rating: 4.7,
    reviews: 634,
    image: "/placeholder.jpg"
  },
  {
    id: "product-4",
    name: "Producto Premium 4",
    description: "Descripción detallada del producto premium con características destacadas y beneficios únicos",
    price: "$179.99",
    rating: 4.9,
    reviews: 445,
    image: "/placeholder.jpg"
  },
  {
    id: "product-5",
    name: "Producto Premium 5",
    description: "Descripción detallada del producto premium con características destacadas y beneficios únicos",
    price: "$159.99",
    rating: 4.6,
    reviews: 321,
    image: "/placeholder.jpg"
  },
  {
    id: "product-6",
    name: "Producto Premium 6",
    description: "Descripción detallada del producto premium con características destacadas y beneficios únicos",
    price: "$139.99",
    rating: 4.8,
    reviews: 278,
    image: "/placeholder.jpg"
  }
]

export default function ProductsPerfectaPage() {
  const [hoveredProduct, setHoveredProduct] = useState<string | null>(null)

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Navigation */}
      <nav className="bg-white shadow-sm sticky top-0 z-50" role="navigation" aria-label="Navegación principal">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <Link href="/demo/perfecta" className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent" aria-label="DreamStore - Inicio">
                DreamStore
              </Link>
            </div>
            <div className="flex items-center space-x-8" role="menubar">
              <Link 
                href="/demo/perfecta" 
                className="text-gray-700 hover:text-gray-900 transition-colors font-medium"
              >
                Inicio
              </Link>
              <Link 
                href="/demo/perfecta/products" 
                className="text-blue-600 hover:text-blue-700 transition-colors font-semibold border-b-2 border-blue-600"
                aria-current="page"
              >
                Productos
              </Link>
              <Link 
                href="/demo/perfecta/about" 
                className="text-gray-700 hover:text-gray-900 transition-colors font-medium"
              >
                Acerca de
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 via-purple-600 to-blue-600 text-white py-16" aria-labelledby="products-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 id="products-heading" className="text-5xl md:text-6xl font-bold mb-4">
            Nuestros Productos Premium
          </h1>
          <p className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto">
            Descubre nuestra colección cuidadosamente seleccionada de productos de alta calidad
          </p>
        </div>
      </section>

      {/* Filters and Stats */}
      <section className="bg-white border-b shadow-sm py-6" aria-label="Filtros y estadísticas">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-4">
              <span className="text-sm font-medium text-gray-700">Filtrar por:</span>
              <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium">
                Todos
              </button>
              <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors text-sm font-medium">
                Más Vendidos
              </button>
              <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors text-sm font-medium">
                Nuevos
              </button>
            </div>
            <div className="text-sm text-gray-600">
              <span className="font-semibold">{products.length}</span> productos disponibles
            </div>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12" role="main">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" role="list" aria-label="Lista de productos">
          {products.map((product) => (
            <article 
              key={product.id}
              id={product.id}
              className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group"
              role="listitem"
              onMouseEnter={() => setHoveredProduct(product.id)}
              onMouseLeave={() => setHoveredProduct(null)}
            >
              {/* Product Image */}
              <div className="relative overflow-hidden bg-gradient-to-br from-gray-100 to-gray-200">
                <div 
                  className="h-64 w-full flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
                  aria-hidden="true"
                >
                  <span className="text-gray-400 text-lg">Imagen del Producto</span>
                </div>
                {product.badge && (
                  <div className="absolute top-4 left-4">
                    <span className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg">
                      {product.badge}
                    </span>
                  </div>
                )}
                <div className="absolute top-4 right-4">
                  <button 
                    className="bg-white rounded-full p-2 shadow-lg hover:bg-gray-100 transition-colors"
                    aria-label={`Agregar ${product.name} a favoritos`}
                  >
                    <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                    </svg>
                  </button>
                </div>
              </div>

              {/* Product Info */}
              <div className="p-6">
                <h2 className="text-xl font-bold mb-2 text-gray-900 group-hover:text-blue-600 transition-colors">
                  {product.name}
                </h2>
                
                {/* Rating */}
                <div className="flex items-center gap-2 mb-3" aria-label={`Calificación: ${product.rating} de 5 estrellas`}>
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <svg
                        key={i}
                        className={`w-5 h-5 ${i < Math.floor(product.rating) ? 'text-yellow-400' : 'text-gray-300'}`}
                        fill="currentColor"
                        viewBox="0 0 20 20"
                        aria-hidden="true"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  <span className="text-sm font-semibold text-gray-700">{product.rating}</span>
                  <span className="text-sm text-gray-500">({product.reviews} reseñas)</span>
                </div>

                <p className="text-gray-600 mb-4 line-clamp-2">
                  {product.description}
                </p>

                {/* Price */}
                <div className="flex items-center justify-between mb-4">
                  <span className="text-3xl font-bold text-gray-900">{product.price}</span>
                  <span className="text-sm text-green-600 font-semibold">En stock</span>
                </div>

                {/* Actions */}
                <div className="flex gap-3">
                  <button 
                    className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 px-4 rounded-lg font-semibold hover:from-blue-700 hover:to-purple-700 transition-all shadow-lg hover:shadow-xl transform hover:scale-105"
                    aria-label={`Agregar ${product.name} al carrito`}
                  >
                    Agregar al Carrito
                  </button>
                  <button 
                    className="px-4 py-3 border-2 border-gray-300 rounded-lg hover:border-blue-600 hover:text-blue-600 transition-colors"
                    aria-label={`Ver detalles de ${product.name}`}
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </main>

      {/* Trust Section */}
      <section className="bg-gray-50 py-12 mt-12" aria-label="Garantías y confianza">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-4">
                <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold mb-2">Compra Segura</h3>
              <p className="text-gray-600 text-sm">Pago 100% seguro con encriptación SSL</p>
            </div>
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-4">
                <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold mb-2">Envío Rápido</h3>
              <p className="text-gray-600 text-sm">Entrega en 24-48 horas a todo el país</p>
            </div>
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-purple-100 rounded-full mb-4">
                <svg className="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold mb-2">Garantía Total</h3>
              <p className="text-gray-600 text-sm">30 días de garantía o devolución del dinero</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12" role="contentinfo">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p>&copy; 2024 DreamStore. Todos los derechos reservados.</p>
        </div>
      </footer>
    </div>
  )
}
