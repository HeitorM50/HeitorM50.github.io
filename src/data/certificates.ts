import type { OrganizationId } from './organizations'

export const certificateCategories = [
  { id: 'certifications', label: { pt: 'Certificações profissionais', en: 'Professional certifications' } },
  { id: 'courses', label: { pt: 'Cursos', en: 'Courses' } },
  { id: 'participation', label: { pt: 'Participação em eventos', en: 'Event participation' } },
  { id: 'extension', label: { pt: 'Extensão universitária', en: 'University extension' } }
] as const

export type Certificate = {
  id: string
  category: typeof certificateCategories[number]['id']
  title: Record<'pt' | 'en', string>
  organizationId: OrganizationId
  issuer: string
  date?: Record<'pt' | 'en', string>
  hours?: number
  document?: string
  // página pública de verificação (ex.: Credly); só com link fornecido pelo Heitor
  credential?: string
}

// Dates describe the event when the certificate does not state an issue date.
// Missing dates, hours and credential URLs are intentionally left unspecified.
export const certificates: Certificate[] = [
  {
    id: 'ibm-bob-v2-developer', category: 'certifications',
    title: { pt: 'IBM Certified Bob v2 Developer – Associate', en: 'IBM Certified Bob v2 Developer – Associate' }, organizationId: 'ibm', issuer: 'IBM',
    date: { pt: 'out. 2026', en: 'Oct 2026' },
    credential: 'https://www.credly.com/badges/53c438bf-46c1-45fe-a60f-ea814d571657'
  },
  {
    id: 'ibm-ai-v1-associate', category: 'certifications',
    title: { pt: 'IBM Artificial Intelligence v1 – Associate', en: 'IBM Artificial Intelligence v1 – Associate' }, organizationId: 'ibm', issuer: 'IBM',
    date: { pt: 'out. 2026', en: 'Oct 2026' },
    credential: 'https://www.credly.com/badges/e7a5e5f2-6e71-4ee6-9f79-500b8f5bac4b'
  },
  {
    id: 'claude-code-in-action', category: 'courses',
    title: { pt: 'Claude Code in Action', en: 'Claude Code in Action' }, organizationId: 'anthropic', issuer: 'Anthropic',
    date: { pt: 'nov. 2026', en: 'Nov 2026' },
    credential: 'https://verify.skilljar.com/c/oc6455uh8n8t'
  },
  {
    id: 'claude-intro-mcp', category: 'courses',
    title: { pt: 'Introduction to Model Context Protocol', en: 'Introduction to Model Context Protocol' }, organizationId: 'anthropic', issuer: 'Anthropic · Claude Academy',
    date: { pt: 'dez. 2026', en: 'Dec 2026' },
    credential: 'https://academy.claude.com/verify/4ad29ef77ff3baf5b0165e486f9db8de'
  },
  { id: 'claude-101', category: 'courses', title: { pt: 'Claude 101', en: 'Claude 101' }, organizationId: 'anthropic', issuer: 'Anthropic' },
  { id: 'claude-cowork', category: 'courses', title: { pt: 'Introduction to Claude Cowork', en: 'Introduction to Claude Cowork' }, organizationId: 'anthropic', issuer: 'Anthropic' },
  {
    id: 'ibm-dev-day', category: 'participation',
    title: { pt: 'IBM Dev Day: Bob in Action', en: 'IBM Dev Day: Bob in Action' }, organizationId: 'ibm', issuer: 'IBM',
    date: { pt: '27–30 ago. 2026', en: '27–30 Aug 2026' },
    document: '/certificates/ibm-dev-day-bob-in-action.pdf'
  },
  {
    id: 'pmi-df-2026', category: 'participation',
    title: { pt: 'Hackathon PMI-DF 2026', en: 'Hackathon PMI-DF 2026' }, organizationId: 'pmi-df', issuer: 'Student Club · PMI-DF',
    date: { pt: '11–12 set. 2026', en: '11–12 Sep 2026' }, hours: 11,
    document: '/certificates/hackathon-pmi-df-2026.pdf'
  },
  {
    id: 'agent-stack-48', category: 'participation',
    title: { pt: 'Agent Stack 48 · AI Agents & Tools Hackathon', en: 'Agent Stack 48 · AI Agents & Tools Hackathon' }, organizationId: 'lablab', issuer: 'lablab.ai',
    date: { pt: '11–13 dez. 2026', en: '11–13 Dec 2026' },
    document: '/certificates/agent-stack-48-hackathon.pdf'
  },
  {
    id: 'ifood-camp', category: 'participation',
    title: { pt: 'iFood CAMP', en: 'iFood CAMP' }, organizationId: 'ifood', issuer: 'iFood',
    document: '/certificates/ifood-camp.pdf'
  },
  { id: 'unbaja-extension', category: 'extension', title: { pt: 'Equipe de Competição (UnBaja)', en: 'Competition Team (UnBaja)' }, organizationId: 'unb', issuer: 'UnB' },
  { id: 'unb-courses-showcase', category: 'extension', title: { pt: 'Mostra de Cursos', en: 'Degree Program Showcase' }, organizationId: 'unb', issuer: 'UnB' },
  { id: 'unb-research-labs', category: 'extension', title: { pt: 'Laboratórios de Pesquisa', en: 'Research Laboratories' }, organizationId: 'unb', issuer: 'UnB' },
  {
    id: 'unb-pytorch-deep-learning', category: 'extension',
    title: { pt: 'Introdução ao Aprendizado Profundo com PyTorch', en: 'Introduction to Deep Learning with PyTorch' }, organizationId: 'unb', issuer: 'UnB · FCTE',
    date: { pt: '20–25 set. 2026', en: '20–25 Sep 2026' }, hours: 8
  },
  {
    id: 'unb-secure-code', category: 'extension',
    title: { pt: 'Código Seguro: da Ideia à Produção', en: 'Secure Code: From Idea to Production' }, organizationId: 'unb', issuer: 'UnB · FCTE',
    date: { pt: '22 set. 2026', en: '22 Sep 2026' }, hours: 4
  },
  {
    id: 'unb-competitive-programming-panel', category: 'extension',
    title: { pt: 'Mesa Redonda de Programação Competitiva', en: 'Competitive Programming Round Table' }, organizationId: 'unb', issuer: 'UnB · Departamento de Ciência da Computação',
    date: { pt: '24 set. 2026', en: '24 Sep 2026' }, hours: 8
  },
  {
    id: 'unb-programming-marathon-xiv', category: 'extension',
    title: { pt: 'XIV Maratona UnB de Programação', en: 'XIV UnB Programming Marathon' }, organizationId: 'unb', issuer: 'UnB · Departamento de Ciência da Computação',
    date: { pt: '25 set. 2026', en: '25 Sep 2026' }, hours: 8
  }
]
