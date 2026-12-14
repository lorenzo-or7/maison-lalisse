import { useEffect, useRef } from 'react'
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react'
import { casa } from '../data/casa'
import { img, SUAVE, useSituacao } from '../lib/util'

const linhas = ['Um encontro', 'com o charme', 'francês']

const selos = [
  { gravura: 'gravura-latte', nome: 'Cafés especiais', texto: 'Seis origens, da Etiópia à Costa Rica' },
  { gravura: 'gravura-stand', nome: 'Confeitaria', texto: 'O balcão muda conforme o dia' },
  { gravura: null, nome: 'Piano ao vivo', texto: 'Em ocasiões, acompanha o café' },
]

/** Teclas em traço de gravura, para o selo do piano. */
function Teclas() {
  return (
    <svg viewBox="0 0 44 32" aria-hidden="true" fill="none" stroke="#2C4A8A" strokeWidth="1.4">
      <path d="M1 1h42v30H1zM8 18v13M15 18v13M22 1v30M29 18v13M36 18v13" />
      <path d="M6 1h4.4v17H6zM13 1h4.4v17H13zM27 1h4.4v17H27zM34 1h4.4v17H34z" fill="#2C4A8A" />
    </svg>
  )
}

export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const parado = useReducedMotion()
  const { texto, aberto } = useSituacao()

  // profundidade: a caneca acompanha o ponteiro e a rolagem; o tecido atrás se move menos
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const px = useSpring(useMotionValue(0), { stiffness: 60, damping: 20 })
  const py = useSpring(useMotionValue(0), { stiffness: 60, damping: 20 })
  const rolagem = useTransform(scrollYProgress, [0, 1], [0, parado ? 0 : -70])
  const tecidoY = useTransform(scrollYProgress, [0, 1], [0, parado ? 0 : 60])
  const x = useTransform(px, (v) => v * 18)
  const y = useTransform(py, (v) => v * 12)
  const tx = useTransform(px, (v) => v * -8)

  useEffect(() => {
    if (parado || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    const el = ref.current!
    const mover = (e: PointerEvent) => {
      const r = el.getBoundingClientRect()
      px.set((e.clientX - r.left) / r.width - 0.5)
      py.set((e.clientY - r.top) / r.height - 0.5)
    }
    el.addEventListener('pointermove', mover)
    return () => el.removeEventListener('pointermove', mover)
  }, [parado, px, py])

  return (
    <section id="inicio" className="hero" ref={ref}>
      <div className="hero__texto">
        <motion.p className="hero__rubrica" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.7, delay: 0.15 }}>
          <span>Café &amp; Pâtisserie</span> <i aria-hidden="true">•</i> <span>Curitiba</span> <i aria-hidden="true">•</i> <span>Est. 2022</span>
        </motion.p>
        <h1>
          {linhas.map((l, i) => (
            <span className="hero__linha" key={l}>
              <motion.span
                initial={{ y: '108%' }}
                animate={{ y: 0 }}
                transition={{ duration: 0.95, delay: 0.25 + i * 0.09, ease: SUAVE }}
              >
                {l}{' '}
              </motion.span>
            </span>
          ))}
        </h1>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.7, delay: 0.75 }}>
          <p className="hero__sub">Cafés de origem, doces do balcão e brunch sem pressa, servidos entre madeira escura, lustre de cristal e porcelana azul, no coração de Curitiba.</p>
          <div className="hero__acoes">
            <a className="botao botao--creme" href="#cardapio">Explorar o cardápio</a>
            <a className="elo elo--creme" href="#casa">Conhecer a Maison</a>
          </div>
          <p className="hero__agora">
            <span><span className={`ponto ${aberto ? 'ponto--on' : ''}`} aria-hidden="true" />{texto}</span>
            <a href="#visite">{casa.endereco.rua}</a>
          </p>
        </motion.div>
      </div>

      <div className="hero__cena">
      <motion.div
        className="hero__tecido"
        initial={{ clipPath: 'inset(0 0 100% 0)' }}
        animate={{ clipPath: 'inset(0 0 0% 0)' }}
        transition={{ duration: 1.1, ease: SUAVE }}
        aria-hidden="true"
      >
        <motion.div className="hero__toile" style={{ y: tecidoY, x: tx }} />
      </motion.div>
      <motion.div className="hero__produto" style={{ y: rolagem }}>
        <motion.div
          initial={{ y: 90, opacity: 0, rotate: 3 }}
          animate={{ y: 0, opacity: 1, rotate: 0 }}
          transition={{ duration: 1.15, delay: 0.35, ease: SUAVE }}
        >
          <motion.img
            style={{ x, y }}
            src={img('caneca-1064')}
            srcSet={`${img('caneca-560')} 560w, ${img('caneca-1064')} 1064w`}
            sizes="(max-width: 860px) 80vw, 42vw"
            width={1064}
            height={1193}
            alt="Caneca de porcelana branca com flores pintadas em azul, café coberto de chantilly, canela e raspas de chocolate"
            fetchPriority="high"
          />
        </motion.div>
      </motion.div>
      </div>

      <motion.ul className="hero__selos" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.95, ease: SUAVE }}>
        {selos.map((s) => (
          <li key={s.nome}>
            <span className="medalha">{s.gravura ? <img src={img(s.gravura)} width={240} height={200} alt="" /> : <Teclas />}</span>
            <p><b>{s.nome}</b>{s.texto}</p>
          </li>
        ))}
      </motion.ul>
    </section>
  )
}
