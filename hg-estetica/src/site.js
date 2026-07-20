const WHATSAPP_NUMBER = '5545991561803'

const buildWhatsapp = (message) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`

export const whatsappUrl = buildWhatsapp(
  'Olá! Vim pelo site e gostaria de um orçamento.',
)

// Link para um serviço específico (usado nos cards de serviço).
export const whatsappForService = (service) =>
  buildWhatsapp(
    `Olá! Vim pelo site e gostaria de um orçamento de ${service}.`,
  )

export const phoneLabel = '(45) 99156-1803'
export const instagram = 'https://www.instagram.com/hg_esteticaautomotivas'
export const instagramHandle = '@hg_esteticaautomotivas'

export const address = {
  street: 'R. Plínio Salgado, 790 — Neva',
  city: 'Cascavel — PR · 85802-270',
}

const fullAddress = 'R. Plínio Salgado, 790 - Neva, Cascavel - PR, 85802-270'

// Embed do Google Maps sem necessidade de chave de API.
export const mapEmbedUrl = `https://www.google.com/maps?q=${encodeURIComponent(
  fullAddress,
)}&output=embed`

// Link para abrir a rota no app/site do Google Maps.
export const mapLinkUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  fullAddress,
)}`

export const nav = [
  { href: '#serv', label: 'Serviços' },
  { href: '#antesdepois', label: 'Antes & Depois' },
  { href: '#horario', label: 'Localização' },
]

export const services = [
  {
    id: '01',
    title: 'Lavagem Premium',
    text: 'Níveis 1, Master e detalhada. Limpeza completa com produtos de alto padrão.',
    photo: 'lavagem',
    image: '/lavagem.webp',
    accent: 'var(--yellow)',
  },
  {
    id: '02',
    title: 'Polimento',
    text: 'Comercial e técnico. Remove riscos e restaura o brilho e a profundidade da pintura.',
    photo: 'polimento',
    image: '/polimento.webp',
    accent: 'var(--green)',
  },
  {
    id: '03',
    title: 'Vitrificação',
    text: 'Proteção cerâmica de longa duração. Brilho intenso e blindagem da pintura.',
    photo: 'vitrificação',
    image: '/vitrificacao.webp',
    accent: 'var(--yellow)',
  },
  {
    id: '04',
    title: 'Higienização Interna',
    text: 'Limpeza completa de bancos, forros, painel e carpetes.',
    photo: 'interior',
    image: '/interna.webp',
    accent: 'var(--green)',
  },
  {
    id: '05',
    title: 'Cristalização de Faróis',
    text: 'Restaura a transparência e a luminosidade dos faróis.',
    photo: 'faróis',
    image: '/farois.webp',
    accent: 'var(--yellow)',
  },
  {
    id: '06',
    title: 'Lavagem de Moto',
    text: 'Lavagem e detalhamento completo da sua moto, com cuidado em cada detalhe.',
    photo: 'moto',
    image: '/moto.webp',
    accent: 'var(--green)',
  },
]

export const hours = [
  { days: 'Terça a Sexta', time: '18h – 23h' },
  { days: 'Sábado', time: '07h – 19h' },
  { days: 'Domingo · Segunda', time: 'Fechado', closed: true },
]

export const comparisons = [
  {
    key: 'motor',
    title: 'Lavagem de Motor',
    label: 'lavagem de motor',
    before: '/antes-motor.webp',
    after: '/depois-motor.webp',
  },
  {
    key: 'polimento',
    title: 'Polimento Técnico',
    label: 'polimento',
    before: '/antes-polimento.webp',
    after: '/depois-polimento.webp',
  },
]
