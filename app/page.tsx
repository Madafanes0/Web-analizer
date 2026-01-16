import Link from "next/link"

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      <div className="z-10 max-w-5xl w-full items-center justify-between font-mono text-sm">
        <h1 className="text-4xl font-bold text-center mb-8">
          Web Analyzer Agent
        </h1>
        <p className="text-center mb-8 text-muted-foreground">
          Analiza páginas web y genera recomendaciones de mejora con IA
        </p>
        <div className="flex flex-col items-center gap-4">
          <Link
            href="/dashboard"
            className="px-6 py-3 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 font-semibold"
          >
            Ir al Dashboard
          </Link>
          <div className="flex gap-4 mt-4">
            <Link
              href="/demo/mala"
              className="px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-600"
            >
              Web Mala
            </Link>
            <Link
              href="/demo/decente"
              className="px-4 py-2 bg-yellow-500 text-white rounded-md hover:bg-yellow-600"
            >
              Web Decente
            </Link>
            <Link
              href="/demo/perfecta"
              className="px-4 py-2 bg-green-500 text-white rounded-md hover:bg-green-600"
            >
              Web Perfecta
            </Link>
          </div>
        </div>
      </div>
    </main>
  )
}
