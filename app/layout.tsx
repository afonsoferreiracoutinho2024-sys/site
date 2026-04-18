import type { Metadata, Viewport } from 'next'
import { Outfit, Manrope } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { Toaster } from 'sonner'
import { LanguageProvider } from '@/contexts/language-context'
import './globals.css'

const outfit = Outfit({ 
  subsets: ["latin"],
  variable: '--font-outfit',
  display: 'swap',
})

const manrope = Manrope({ 
  subsets: ["latin"],
  variable: '--font-manrope',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Hardtek · Solutions informatiques rapides et fiables',
  description: 'Réparation, optimisation, vente et configuration. Hardtek redonne à vos appareils toute leur puissance — propre, rapide, fiable.',
  generator: 'v0.app',
  icons: {
    icon: '/hardtek-logo.jpg',
    apple: '/hardtek-logo.jpg',
  },
}

export const viewport: Viewport = {
  themeColor: '#0d0907',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="fr" className={`${outfit.variable} ${manrope.variable} bg-[#0d0907]`}>
      <body className="font-body antialiased bg-[#0d0907] text-[#faf4ec]">
        <LanguageProvider>
          {children}
          <Toaster
            theme="dark"
            position="top-right"
            toastOptions={{
              style: {
                background: "#18181b",
                border: "1px solid rgba(255,255,255,0.08)",
                color: "#fafafa",
              },
            }}
          />
        </LanguageProvider>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
