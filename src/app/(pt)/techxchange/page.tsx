import type { Metadata } from 'next'
import { TechxchangePage } from '@/components/TechxchangePage'

export const metadata: Metadata = {
  title: 'IBM TechXchange 2026',
  description: 'Do 1º lugar no Pre-conference Dev Day Hackathon com o Hindsight à semana no IBM TechXchange 2026, em Atlanta, contada pelos posts no LinkedIn.',
  alternates: { canonical: '/techxchange/', languages: { 'pt-BR': '/techxchange/', en: '/en/techxchange/' } }
}

export default function Page() {
  return <TechxchangePage locale="pt" />
}
