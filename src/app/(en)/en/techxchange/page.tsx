import type { Metadata } from 'next'
import { TechxchangePage } from '@/components/TechxchangePage'

export const metadata: Metadata = {
  title: 'IBM TechXchange 2026',
  description: 'From 1st place at the Pre-conference Dev Day Hackathon with Hindsight to a week at IBM TechXchange 2026 in Atlanta, told through LinkedIn posts.',
  alternates: { canonical: '/en/techxchange/', languages: { 'pt-BR': '/techxchange/', en: '/en/techxchange/' } }
}

export default function Page() {
  return <TechxchangePage locale="en" />
}
