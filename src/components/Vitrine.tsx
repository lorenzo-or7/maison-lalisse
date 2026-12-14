import { useRef, useState, type KeyboardEvent } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { cardapio, preco } from '../data/cardapio'
import { img, SUAVE } from '../lib/util'
import { Prato } from './Prato'

const todos = cardapio.flatMap((s) => s.grupos.flatMap((g) => g.itens))
const pegar = (...nomes: string[]) => nomes.map((n) => todos.find((i) => i.nome === n)!)

const vitrine = [
  {
    id: 'cafes', gravura: 'gravura-latte', grupo: 'classicos', nome: 'Cafés', figura: 'latte-camadas', w: [440, 860], dim: [860, 1071], escala: 0.72,
    alt: 'Café em camadas com espiral de cacau, servido em taça de vidro',
    texto: 'Os clássicos da casa vão do macchiato de 50 ml ao vienense com chantilly. Quem quer provar origens encontra seis, da Etiópia à Costa Rica.',
    itens: pegar('Cappuccino Italiano', 'Café Vienense', 'Café Noisette'),
  },
  {
    id: 'patisserie', gravura: 'gravura-fatia', grupo: 'doces-todos', nome: 'Pâtisserie', figura: 'fatia', w: [400, 720], dim: [720, 743], escala: 0.62,
    alt: 'Fatia de bolo em camadas, com creme e recheio vermelho',
    texto: 'O balcão muda conforme o dia. Os doces especiais não têm lista fixa, então vale chegar perto do vidro e perguntar.',
    itens: pegar('Brownie', 'Waffle', 'Trufa ou Brigadeiro'),
  },
  {
    id: 'brunch', gravura: 'gravura-croissant', grupo: 'salgados-todos', nome: 'Salgados e brunch', figura: 'croissant', w: [480, 1000], dim: [1000, 560], escala: 0.94,
    alt: 'Croissant dourado com recheio derretido',
    texto: 'Mistos, quiches, folhados e sanduíche na baguete, do café da manhã ao meio da tarde. Para o brunch, vale reservar.',
    itens: pegar('Misto Integral', 'Folhados', 'Cesta de Pães'),
  },
  {
    id: 'chas', gravura: 'gravura-stand', grupo: 'chas', nome: 'Chás', figura: 'boleira', w: [480, 1000], dim: [1000, 874], escala: 0.9,
    alt: 'Boleira de porcelana da Maison Lalisse com pãezinhos e acompanhamentos',
    texto: 'Chai com leite, quente ou gelado, mate batido com limão e chá inglês Twinings. Com uma cesta de pães na mesa, a tarde está resolvida.',
    itens: pegar('Chai', 'Chá Quente', 'Chá Gelado'),
  },
]

export function Vitrine() {
  const [i, setI] = useState(0)
  const parado = useReducedMotion()
  const abas = useRef<(HTMLButtonElement | null)[]>([])
  const v = vitrine[i]

  const teclas = (e: KeyboardEvent) => {
    const d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key]
    if (!d) return
    e.preventDefault()
    const n = (i + d + vitrine.length) % vitrine.length
    setI(n)
    abas.current[n]?.focus()
  }

  return (
    <section className="vitrine" aria-labelledby="t-vitrine">
      <div className="caixa vitrine__grade">
        <div className="vitrine__lista">
          <h2 id="t-vitrine">O que vai ser hoje?</h2>
          <div role="tablist" aria-orientation="vertical" aria-labelledby="t-vitrine" onKeyDown={teclas}>
            {vitrine.map((x, n) => (
              <button
                key={x.id}
                ref={(el) => { abas.current[n] = el }}
                role="tab"
                id={`vt-${x.id}`}
                aria-selected={n === i}
                aria-controls="vt-painel"
                tabIndex={n === i ? 0 : -1}
                type="button"
                onClick={() => setI(n)}
              >
                <span>{x.nome}</span>
                <img src={img(x.gravura)} width={240} height={200} alt="" loading="lazy" />
              </button>
            ))}
          </div>
        </div>

        <div className="vitrine__mesa">
          <motion.div className="vitrine__prato" animate={{ rotate: parado ? 0 : i * 103 }} transition={{ type: 'spring', stiffness: 45, damping: 14 }}>
            <Prato />
          </motion.div>
          <AnimatePresence initial={false}>
            <motion.img
              key={v.id}
              className="vitrine__figura"
              src={img(`${v.figura}-${v.w[1]}`)}
              srcSet={v.w.map((w) => `${img(`${v.figura}-${w}`)} ${w}w`).join(', ')}
              sizes="(max-width: 860px) 70vw, 34vw"
              width={v.dim[0]}
              height={v.dim[1]}
              alt={v.alt}
              style={{ width: `${v.escala * 100}%`, x: '-50%' }}
              initial={{ opacity: 0, y: '-72%', rotate: -14, scale: 0.92 }}
              animate={{ opacity: 1, y: '-50%', rotate: 0, scale: 1 }}
              exit={{ opacity: 0, y: '-34%', rotate: 12, scale: 0.94, transition: { duration: 0.22 } }}
              transition={{ duration: 0.6, ease: SUAVE }}
            />
          </AnimatePresence>
        </div>

        <div className="vitrine__nota" role="tabpanel" id="vt-painel" aria-labelledby={`vt-${v.id}`}>
          {/* as quatro notas ocupam a mesma célula: a altura não muda na troca */}
          <div className="vitrine__pilha">
            {vitrine.map((x, n) => (
              <motion.div key={x.id} inert={n !== i} initial={false} animate={{ opacity: n === i ? 1 : 0 }} transition={{ duration: n === i ? 0.35 : 0 }}>
                <p>{x.texto}</p>
                <ul>
                  {x.itens.map((it) => (
                    <li key={it.nome}><span>{it.nome}</span><i aria-hidden="true" /><b>{preco(it.precos[0].valor)}</b></li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
          <a className="elo" href="#cardapio" onClick={() => window.dispatchEvent(new CustomEvent('carte', { detail: v.grupo }))}>
            Ver no cardápio
          </a>
          <small>Fotos ilustrativas. A seleção varia conforme o dia.</small>
        </div>
      </div>
    </section>
  )
}
