import type React from "react"
import type { Metadata } from "next"
import { Inter, Geist_Mono, Anton } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const _inter = Inter({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })
const _anton = Anton({ subsets: ["latin"], weight: "400", variable: "--font-display" })

export const metadata: Metadata = {
  title: "Santiago Villaseñor | Diseñador UI & E-commerce Senior",
  description:
    "Portafolio de Santiago Villaseñor — diseñador gráfico especializado en marketing, branding y comunicación de producto para empresas de tecnología.",
  generator: 'v0.app'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" className="dark">
      <body className={`font-sans antialiased ${_anton.variable}`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
