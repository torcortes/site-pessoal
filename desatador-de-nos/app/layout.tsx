
import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Médico Desatador de Nós — Consultoria Clínica Independente',
  description: 'Decisão clínica independente para casos graves, complicados e complexos.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  )
}
