import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import '../tokens.css'
import '../globals.css'
import { site } from '@/data/portfolio'
import { staticRuntime } from '@/data/static-runtime'

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: 'Heitor Ricardo — Engenharia de Software', template: '%s — Heitor Ricardo' },
  description: 'Portfólio de Heitor Ricardo: desenvolvedor full stack avançando em AI Engineering, com Python, TypeScript e React.',
  alternates: { canonical: '/', languages: { 'pt-BR': '/', en: '/en/' } },
  openGraph: {
    type: 'website', locale: 'pt_BR', siteName: site.name,
    title: 'Heitor Ricardo — Engenharia de Software',
    description: 'Full stack e AI Engineering: projetos, decisões técnicas e resultados.',
    url: '/', images: [{ url: '/media/hindsight.webp', width: 1400, height: 875, alt: 'Projeto Hindsight' }]
  },
  twitter: { card: 'summary_large_image', title: 'Heitor Ricardo — Engenharia de Software', description: 'Desenvolvedor full stack avançando em AI Engineering.', images: ['/media/hindsight.webp'] },
  icons: { icon: '/favicon.svg' }
}

export default function PortugueseLayout({ children }: { children: ReactNode }) {
  return <html lang="pt-BR"><head><link rel="preload" href="/fonts/tektur-latin.woff2" as="font" type="font/woff2" crossOrigin="anonymous" /><link rel="preload" href="/fonts/inter-latin.woff2" as="font" type="font/woff2" crossOrigin="anonymous" /><meta name="theme-color" content="#0B0A0F" /><script data-static-runtime dangerouslySetInnerHTML={{ __html: staticRuntime }} /></head><body>{children}</body></html>
}
