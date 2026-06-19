import type { Metadata } from "next"
import { Dancing_Script, Playfair_Display, Lato } from "next/font/google"
import "./globals.css"
import { Nav } from "@/components/nav"
import Footer from "@/components/footer"

const dancingScript = Dancing_Script({ subsets: ["latin"], variable: "--font-dancing", display: "swap" })
const playfairDisplay = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair", style: ["normal", "italic"], weight: ["400","500","600","700"], display: "swap" })
const lato = Lato({ subsets: ["latin"], weight: ["300","400","700"], variable: "--font-lato", display: "swap" })

export const metadata: Metadata = {
  title: "Rooted in Love",
  description: "Plants, purpose, and a life worth writing about.",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${dancingScript.variable} ${playfairDisplay.variable} ${lato.variable}`}>
      <body style={{ background: '#f5f0e6', color: '#2c2418' }}>
        <Nav />
        {children}
        <Footer />
      </body>
    </html>
  )
}
