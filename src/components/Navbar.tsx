import { useEffect, useRef, useState } from 'react'
import { casa, contato } from '../data/casa'
import { recursos } from '../data/recursos'
import { img, useSituacao } from '../lib/util'

export const links: { id: string; nome: string; pt?: string }[] = [
  { id: 'inicio', nome: 'Início' },
  { id: 'cardapio', nome: 'La Carte', pt: 'Cardápio' },
  { id: 'casa', nome: 'La Maison', pt: 'A casa' },
  ...(recursos.showPianoExperience ? [{ id: 'experiencia', nome: 'Experiência' }] : []),
  { id: 'galeria', nome: 'Galeria' },
  { id: 'visite', nome: 'Visite-nos' },
]

export function Navbar() {
  const [ativo, setAtivo] = useState('inicio')
  const [compacta, setCompacta] = useState(false)
  const menu = useRef<HTMLDialogElement>(null)
  const { texto, aberto } = useSituacao()

  useEffect(() => {
    const obs = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setAtivo(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    links.forEach((l) => {
      const el = document.getElementById(l.id)
      if (el) obs.observe(el)
    })
    const rolar = () => setCompacta(window.scrollY > 40)
    rolar()
    window.addEventListener('scroll', rolar, { passive: true })
    const mq = window.matchMedia('(min-width: 1000px)')
    const fechar = () => mq.matches && menu.current?.close()
    mq.addEventListener('change', fechar)
    return () => {
      obs.disconnect()
      window.removeEventListener('scroll', rolar)
      mq.removeEventListener('change', fechar)
    }
  }, [])

  const item = (l: (typeof links)[number]) => (
    <a key={l.id} href={`#${l.id}`} aria-current={ativo === l.id ? 'location' : undefined} title={l.pt}>
      {l.nome}
    </a>
  )

  return (
    <header className={`nav ${compacta ? 'nav--compacta' : ''}`}>
      <div className="nav__linha">
        <nav className="nav__lado" aria-label="Principal">{links.slice(0, 3).map(item)}</nav>
        <a className="nav__logo" href="#inicio" aria-label="Maison Lalisse, ir para o início">
          <img src={img('logo-navy')} width={720} height={281} alt="Maison Lalisse, est 2022" />
        </a>
        <nav className="nav__lado nav__lado--fim" aria-label="Principal, continuação">
          {links.slice(3).map(item)}
          <a className="botao botao--mini" href={contato.href} target="_blank" rel="noopener noreferrer">Contato</a>
        </nav>
        <button className="nav__abrir" type="button" aria-haspopup="dialog" onClick={() => menu.current?.showModal()}>
          Menu
        </button>
      </div>

      <dialog ref={menu} className="menu" aria-label="Menu">
        <div className="menu__topo">
          <img src={img('logo-cream')} width={720} height={281} alt="" />
          <button type="button" onClick={() => menu.current?.close()}>Fechar</button>
        </div>
        <nav aria-label="Menu">
          {links.map((l) => (
            <a key={l.id} href={`#${l.id}`} onClick={() => menu.current?.close()}>
              {l.nome}
              {l.pt && <small>{l.pt}</small>}
            </a>
          ))}
        </nav>
        <div className="menu__pe">
          <p><span className={`ponto ${aberto ? 'ponto--on' : ''}`} aria-hidden="true" />{texto}</p>
          <p>{casa.endereco.rua}, {casa.endereco.bairro}</p>
          <a className="botao botao--creme" href={contato.href} target="_blank" rel="noopener noreferrer">{contato.rotulo}</a>
        </div>
      </dialog>
    </header>
  )
}
