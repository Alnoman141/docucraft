import { Inter } from "next/font/google"
import "./globals.css"
import LayoutShell from "./layout-shell"

const inter = Inter({ subsets: ["latin"] })

export const metadata = {
  title: "DocuCraft - A documentation website by Protocol",
  description: "A documentation website by Protocol",
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <LayoutShell>{children}</LayoutShell>
      </body>
    </html>
  )
}
