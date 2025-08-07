"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function NotFound() {
  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center">
      <div className="text-center max-w-md mx-auto px-4">
        <h1 className="text-4xl font-bold mb-4">404 - Página Não Encontrada</h1>
        <p className="text-gray-400 mb-8">A página que você está procurando não existe ou foi movida.</p>
        <Button asChild className="bg-blue-600 hover:bg-blue-700">
          <Link href="/">Voltar ao Início</Link>
        </Button>
      </div>
    </div>
  )
}
