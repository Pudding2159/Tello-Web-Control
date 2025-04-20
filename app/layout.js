import { Inter } from 'next/font/google'
import './globals.css'
const inter = Inter({ subsets: ['latin'] })


export const metadata = {
  title: 'TelloWeb',
  icons: {
    icon: '/image/favicon3.ico',
    apple: '/image/favicon3.ico',
    shortcut: '/image/favicon3.ico',
  }
}
export default function RootLayout({ children }) {
  return (
    <html lang="en">

      <body className={inter.className}>{children}</body>
    </html>
  )
}
