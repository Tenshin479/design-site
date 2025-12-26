import './globals.css'
import type { Metadata } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import Header from '../components/Header'
import Footer from '../components/Footer'
import GridLines from '../components/GridLines'
import CustomCursor from '../components/CustomCursor'
import SmoothScroll from '../components/SmoothScroll'
import { ThemeProvider } from '../components/ThemeProvider'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const playfair = Playfair_Display({ subsets: ['latin'], variable: '--font-playfair' })

export const metadata: Metadata = {
  title: 'Designer Name',
  description: 'Creative Direction & Visual Design',
  icons: { icon: '/favicon.ico' }
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN" suppressHydrationWarning>
      <body className={`${inter.variable} ${playfair.variable} font-sans`}>
        <ThemeProvider attribute="data-theme" defaultTheme="system" enableSystem>
          <div className="container">
            <Header />
          </div>
          <div className="divider" />
          <GridLines />
          <SmoothScroll />
          <div className="container">{children}</div>
          <div className="divider" />
          <div className="container">
            <Footer />
          </div>
          <CustomCursor />
        </ThemeProvider>
      </body>
    </html>
  )
}

