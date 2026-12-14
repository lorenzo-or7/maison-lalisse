import { useRef, useState, type CSSProperties, type KeyboardEvent } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { img, SUAVE } from '../lib/util'
import { Foto, tamanhos } from './Foto'

const fotos = [
  { nome: 'vitrine', legenda: 'O balcão de doces', alt: 'Balcão de vidro com tortas e doces, candelabros e relógio dourado sobre prateleiras de madeira' },
  { nome: 'fachada', legenda: 'A fachada, na Av. Silva Jardim', alt: 'Fachada da Maison Lalisse com toldos azul-marinho, floreiras e banco de madeira na calçada' },
  { nome: 'escadaria', legenda: 'O relógio e a escadaria', alt: 'Relógio de pêndulo, mesa redonda e escadaria com corrimão de ferro' },
  { nome: 'lustre', legenda: 'O lustre e a Vespa', alt: 'Lustre de cristal acima da escadaria e Vespa vermelha no térreo' },
  { nome: 'madeira', legenda: 'O salão de madeira', alt: 'Salão com painéis de madeira, sofá capitonê, espelhos e banquetas junto à janela' },
  { nome: 'jardim', legenda: 'A fonte do jardim', alt: 'Fonte com cabeça de leão cercada por jardim vertical' },
]

export function Galeria() {
  const [{ i, dir }, set] = useState({ i: 0, dir: 0 })
  const [aberta, setAberta] = useState(false)
  const caixa = useRef<HTMLDialogElement>(null)

  const abrir = (n: number) => {
    set({ i: n, dir: 0 })
    setAberta(true)
    caixa.current?.showModal()
  }
  const ir = (d: number) => set((s) => ({ i: (s.i + d + fotos.length) % fotos.length, dir: d }))
  const teclas = (e: KeyboardEvent) => {
    if (e.key === 'ArrowRight') ir(1)
    if (e.key === 'ArrowLeft') ir(-1)
  }
  const f = fotos[i]

  const quadro = (n: number) => {
    const [w, h] = tamanhos[fotos[n].nome]
    return (
      <button key={fotos[n].nome} type="button" className="quadro" style={{ aspectRatio: `${w} / ${h}`, '--r': w / h } as CSSProperties} onClick={() => abrir(n)} aria-label={`Ampliar foto: ${fotos[n].legenda}`}>
        <Foto nome={fotos[n].nome} alt={fotos[n].alt} sizes="(max-width: 700px) 92vw, 45vw" />
        <span aria-hidden="true">{fotos[n].legenda}</span>
      </button>
    )
  }

  return (
    <section id="galeria" className="galeria" aria-labelledby="t-galeria">
      <div className="caixa">
        <div className="galeria__fila">
          <header className="galeria__texto">
            <h2 id="t-galeria">Entre e olhe em volta</h2>
            <p>Uma volta pela casa, da calçada ao jardim. Toque em uma foto para ampliar.</p>
          </header>
          {quadro(0)}
          {quadro(1)}
        </div>
        <div className="galeria__fila">{[2, 3, 4, 5].map(quadro)}</div>
      </div>

      <dialog
        ref={caixa} className="luz" aria-label="Galeria ampliada" onKeyDown={teclas} onClose={() => setAberta(false)}
        onClick={(e) => (e.target as HTMLElement).dataset.fundo !== undefined && caixa.current?.close()}
      >
        {aberta && (
          <>
            <div className="luz__palco" data-fundo="">
              <AnimatePresence mode="popLayout" initial={false} custom={dir}>
                <motion.img
                  key={f.nome}
                  src={img(`${f.nome}-full`)}
                  width={tamanhos[f.nome][0]}
                  height={tamanhos[f.nome][1]}
                  alt={f.alt}
                  draggable={false}
                  custom={dir}
                  variants={{ entra: (d: number) => ({ opacity: 0, x: d * 70 }), fica: { opacity: 1, x: 0 }, sai: (d: number) => ({ opacity: 0, x: d * -70 }) }}
                  initial="entra"
                  animate="fica"
                  exit="sai"
                  transition={{ duration: 0.38, ease: SUAVE }}
                  drag="x"
                  dragSnapToOrigin
                  dragElastic={0.5}
                  onDragEnd={(_, p) => { if (Math.abs(p.offset.x) > 70) ir(p.offset.x < 0 ? 1 : -1) }}
                />
              </AnimatePresence>
            </div>
            <div className="luz__barra">
              <button type="button" onClick={() => ir(-1)}>Anterior</button>
              <p aria-live="polite">{f.legenda} <small>{i + 1} de {fotos.length}</small></p>
              <button type="button" onClick={() => ir(1)}>Próxima</button>
            </div>
            <button type="button" className="luz__fechar" onClick={() => caixa.current?.close()}>Fechar</button>
          </>
        )}
      </dialog>
    </section>
  )
}
