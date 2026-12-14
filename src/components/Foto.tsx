import { img } from '../lib/util'

/** Dimensões originais, para reservar espaço e evitar deslocamento de layout. */
export const tamanhos: Record<string, [number, number]> = {
  fachada: [1141, 1378], escadaria: [989, 1590], lustre: [1141, 1378], madeira: [1139, 1381], jardim: [1140, 1380],
  vitrine: [1539, 1022], 'foto-latte': [1254, 1254], 'foto-brownie': [1164, 1351], 'foto-boleira': [1078, 1460],
  'foto-camadas': [1254, 1254], 'foto-croissant': [1254, 1254], 'foto-caneca': [1254, 1254], 'foto-brownie-calda': [1254, 1254],
}

type P = { nome: string; alt: string; sizes: string; className?: string; pos?: string }

export function Foto({ nome, alt, sizes, className, pos }: P) {
  const [w, h] = tamanhos[nome]
  return (
    <img
      className={className}
      src={img(`${nome}-900`)}
      srcSet={`${img(`${nome}-480`)} 480w, ${img(`${nome}-900`)} 900w, ${img(`${nome}-full`)} ${w}w`}
      sizes={sizes}
      width={w}
      height={h}
      alt={alt}
      loading="lazy"
      decoding="async"
      style={pos ? { objectPosition: pos } : undefined}
    />
  )
}
