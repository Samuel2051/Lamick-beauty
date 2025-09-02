import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Quicksand, Ubuntu } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { Suspense } from "react"
import "./globals.css"

const quicksand = Quicksand({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-quicksand",
})

const ubuntu = Ubuntu({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  display: "swap",
  variable: "--font-ubuntu",
})

export const metadata: Metadata = {
  title: "LAMICKbeauty - Produtos de Beleza e Cuidado Pessoal",
  description:
    "A LAMICKbeauty é referência em beleza e cuidado pessoal, oferecendo produtos de alta qualidade para realçar sua beleza natural.",
  keywords:
    "beleza, cuidado pessoal, shampoo, condicionador, óleo capilar, gloss labial, produtos de beleza, LAMICKbeauty",
  authors: [{ name: "LAMICKbeauty" }],
  creator: "LAMICKbeauty",
  publisher: "LAMICKbeauty",
  robots: "index, follow",
  openGraph: {
    title: "LAMICKbeauty - Produtos de Beleza e Cuidado Pessoal",
    description:
      "A LAMICKbeauty é referência em beleza e cuidado pessoal, oferecendo produtos de alta qualidade para realçar sua beleza natural.",
    type: "website",
    locale: "pt_BR",
    siteName: "LAMICKbeauty",
  },
  twitter: {
    card: "summary_large_image",
    title: "LAMICKbeauty - Produtos de Beleza e Cuidado Pessoal",
    description:
      "A LAMICKbeauty é referência em beleza e cuidado pessoal, oferecendo produtos de alta qualidade para realçar sua beleza natural.",
  },
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR">
      <body
        className={`font-sans ${GeistSans.variable} ${GeistMono.variable} ${quicksand.variable} ${ubuntu.variable}`}
      >
        <Suspense fallback={null}>{children}</Suspense>
        <Analytics />
      </body>
    </html>
  )
}
