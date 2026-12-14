import { useEffect, useState } from 'react'
import { horarios } from '../data/casa'

export const img = (nome: string) => `${import.meta.env.BASE_URL}img/${nome}.webp`

const hora = (m: number) => `${String(Math.floor(m / 60)).padStart(2, '0')}h${String(m % 60).padStart(2, '0')}`

export function situacao(agora = new Date()) {
  const p = Object.fromEntries(
    new Intl.DateTimeFormat('en-US', { timeZone: 'America/Sao_Paulo', weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' })
      .formatToParts(agora)
      .map((x) => [x.type, x.value]),
  )
  const hoje = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(p.weekday)
  const min = Number(p.hour) * 60 + Number(p.minute)
  const h = horarios[hoje].abre
  if (h && min >= h[0] && min < h[1]) return { hoje, aberto: true, texto: `Aberto agora, até ${hora(h[1])}` }
  if (h && min < h[0]) return { hoje, aberto: false, texto: `Fechado agora, abre hoje às ${hora(h[0])}` }
  for (let i = 1; i <= 7; i++) {
    const d = horarios[(hoje + i) % 7]
    if (d.abre) return { hoje, aberto: false, texto: `Fechado agora, abre ${i === 1 ? 'amanhã' : d.dia.toLowerCase()} às ${hora(d.abre[0])}` }
  }
  return { hoje, aberto: false, texto: 'Fechado' }
}

export function useSituacao() {
  const [s, set] = useState(() => situacao())
  useEffect(() => {
    const t = setInterval(() => set(situacao()), 30_000)
    return () => clearInterval(t)
  }, [])
  return s
}

export const faixa = (a: [number, number] | null) => (a ? `${hora(a[0])} às ${hora(a[1])}` : 'Fechado')

export const SUAVE = [0.22, 1, 0.36, 1] as const
