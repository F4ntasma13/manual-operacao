import type React from "react"
import "./globals.css"
import { Inter } from 'next/font/google'
import type { Metadata } from "next"
import { Toaster } from "@/components/ui/toaster"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Manual ISP - Guia Operacional Completo",
  description: "Manual operacional completo para provedores de internet com procedimentos, políticas e diretrizes por setor.",
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        {children}
        <Toaster />
      </body>
    </html>
  )
}
