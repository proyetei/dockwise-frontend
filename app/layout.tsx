import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Inter } from "next/font/google";
import Providers from "@/components/Providers";
import AuthButton from "@/components/AuthButton";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Dockwise | Dockerfile Analysis Engine",
  description:
    "Analyze and optimize your Dockerfiles with intelligent security, performance, and maintainability scoring.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body className={`${inter.className} bg-gray-50 dark:bg-gray-900`}>
        <Providers>
          <nav className="bg-gradient-to-b from-blue-600 to-purple-600 dark:from-gray-950 dark:to-gray-900 shadow-sm">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent">
                    Dockwise
                  </span>
                </div>
                <AuthButton />
              </div>
            </div>
          </nav>
          <main className="min-h-screen">{children}</main>
          <footer className="bg-gradient-to-b dark:from-gray-900 dark:to-gray-950">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
              <p className="text-center text-sm text-gray-200">
                © Proyetei Reivue  2026 Dockwise
              </p>
            </div>
          </footer>
        </Providers>
      </body>
    </html>
  );
}
