// Sitio web demo - Página principal
"use client"

import { useState } from "react"
import Link from "next/link"

export default function DemoPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    alert("Formulario enviado (demo)")
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <Link href="/demo" className="text-2xl font-bold">Mi Tienda</Link>
            </div>
            <div className="flex items-center space-x-8">
              <Link href="/demo" className="text-gray-700 hover:text-gray-900">
                Inicio
              </Link>
              <Link href="/demo/products" className="text-gray-700 hover:text-gray-900">
                Productos
              </Link>
              <Link href="/demo/about" className="text-gray-700 hover:text-gray-900">
                Acerca de
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-500 to-purple-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold mb-4">Bienvenido a nuestra tienda</h1>
          <p className="text-xl mb-8">Los mejores productos al mejor precio</p>
          <img 
            src="/placeholder.jpg" 
            className="mx-auto mb-8"
            alt=""
          />
          <button className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100">
            Comprar Ahora
          </button>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold mb-8">Características</h1>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-lg shadow">
              <h2 className="text-xl font-semibold mb-2">Rápido</h2>
              <p>Entrega en 24 horas</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow">
              <h2 className="text-xl font-semibold mb-2">Seguro</h2>
              <p>Pago seguro garantizado</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow">
              <h2 className="text-xl font-semibold mb-2">Confiable</h2>
              <p>Miles de clientes satisfechos</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p>&copy; 2024 Mi Tienda. Todos los derechos reservados.</p>
        </div>
      </footer>
    </div>
  )
}
