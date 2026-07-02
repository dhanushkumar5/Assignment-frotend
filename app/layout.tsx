import { Geist_Mono } from "next/font/google"
import localFont from "next/font/local"

import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { cn } from "@/lib/utils"

const soehne = localFont({
  src: [
    {
      path: "../font/Test web fonts (WOFF2)/test-soehne-extraleicht.woff2",
      weight: "200",
      style: "normal",
    },
    {
      path: "../font/Test web fonts (WOFF2)/test-soehne-extraleicht-kursiv.woff2",
      weight: "200",
      style: "italic",
    },
    {
      path: "../font/Test web fonts (WOFF2)/test-soehne-leicht.woff2",
      weight: "300",
      style: "normal",
    },
    {
      path: "../font/Test web fonts (WOFF2)/test-soehne-leicht-kursiv.woff2",
      weight: "300",
      style: "italic",
    },
    {
      path: "../font/Test web fonts (WOFF2)/test-soehne-buch.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../font/Test web fonts (WOFF2)/test-soehne-buch-kursiv.woff2",
      weight: "400",
      style: "italic",
    },
    {
      path: "../font/Test web fonts (WOFF2)/test-soehne-kraftig.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "../font/Test web fonts (WOFF2)/test-soehne-kraftig-kursiv.woff2",
      weight: "500",
      style: "italic",
    },
    {
      path: "../font/Test web fonts (WOFF2)/test-soehne-halbfett.woff2",
      weight: "600",
      style: "normal",
    },
    {
      path: "../font/Test web fonts (WOFF2)/test-soehne-halbfett-kursiv.woff2",
      weight: "600",
      style: "italic",
    },
    {
      path: "../font/Test web fonts (WOFF2)/test-soehne-dreiviertelfett.woff2",
      weight: "700",
      style: "normal",
    },
    {
      path: "../font/Test web fonts (WOFF2)/test-soehne-dreiviertelfett-kursiv.woff2",
      weight: "700",
      style: "italic",
    },
    {
      path: "../font/Test web fonts (WOFF2)/test-soehne-fett.woff2",
      weight: "800",
      style: "normal",
    },
    {
      path: "../font/Test web fonts (WOFF2)/test-soehne-fett-kursiv.woff2",
      weight: "800",
      style: "italic",
    },
    {
      path: "../font/Test web fonts (WOFF2)/test-soehne-extrafett.woff2",
      weight: "900",
      style: "normal",
    },
    {
      path: "../font/Test web fonts (WOFF2)/test-soehne-extrafett-kursiv.woff2",
      weight: "900",
      style: "italic",
    },
  ],
  variable: "--font-soehne",
})

const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
})

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn("antialiased", fontMono.variable, soehne.variable)}
    >
      <body>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  )
}
