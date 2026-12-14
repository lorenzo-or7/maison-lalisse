import { useState } from 'react'
import { motion } from 'motion/react'
import { casa } from '../data/casa'
import { depoimentos as lista } from '../data/depoimentos'
import { img, SUAVE } from '../lib/util'

const N = lista.length
const pose = [
  { x: 0, y: 0, rotate: -0.6, opacity: 1 },
  { x: 16, y: 14, rotate: 2.2, opacity: 1 },
  { x: -12, y: 24, rotate: -2.8, opacity: 1 },
  { x: 0, y: 24, rotate: 0, opacity: 0 },
  { x: 0, y: 24, rotate: 0, opacity: 0 },
]

export function Depoimentos() {
  const [{ a, saiu }, set] = useState({ a: 0, saiu: -1 })
  const [inteiro, setInteiro] = useState(false)
  const ir = (d: number) => {
    setInteiro(false)
    set((s) => ({ a: (s.a + d + N) % N, saiu: d > 0 ? s.a : -1 }))
  }

  return (
    <section className="cartas" aria-labelledby="t-cartas">
      <div className="caixa cartas__grade">
        <header>
          <h2 id="t-cartas">Recados de quem passou por aqui</h2>
          <p>Trechos de avaliações de clientes. As notas são as que cada pessoa deu para comida, serviço e ambiente.</p>
          <div className="cartas__nav">
            <button type="button" onClick={() => ir(-1)}>Anterior</button>
            <span aria-live="polite">{a + 1} de {N}</span>
            <button type="button" onClick={() => ir(1)}>Próximo</button>
          </div>
          <a className="elo elo--creme" href={casa.avaliacoesGoogle} target="_blank" rel="noopener noreferrer">Ler avaliações no Google</a>
        </header>

        <div className="cartas__pilha">
          {lista.map((d, i) => {
            const o = (i - a + N) % N
            const frente = o === 0
            const p = pose[o]
            const voa = i === saiu
            return (
              <motion.article
                key={d.autor}
                className="postal"
                inert={!frente}
                initial={false}
                animate={voa ? { ...p, x: [0, 420, p.x], rotate: [0, 9, p.rotate], opacity: [1, 0, p.opacity] } : p}
                transition={{ duration: voa ? 0.6 : 0.5, ease: SUAVE }}
                style={{ zIndex: voa ? N + 1 : N - o }}
                drag={frente ? 'x' : false}
                dragSnapToOrigin
                dragElastic={0.4}
                onDragEnd={(_, e) => { if (Math.abs(e.offset.x) > 80) ir(e.offset.x < 0 ? 1 : -1) }}
              >
                <div className="postal__recado">
                  <blockquote>
                    <p>“{d.citacao}”</p>
                    {d.fecho && <p>“{d.fecho}”</p>}
                  </blockquote>
                  <button type="button" className="elo" aria-expanded={frente && inteiro} onClick={() => setInteiro((v) => !v)}>
                    {frente && inteiro ? 'Fechar resumo' : 'Ver resumo do relato'}
                  </button>
                  {frente && inteiro && <p className="postal__resumo"><b>Resumo nosso.</b> {d.resumo}</p>}
                </div>
                <div className="postal__verso">
                  <div className="postal__selo" aria-hidden="true">
                    <img src={img('carruagem-azul')} width={520} height={256} alt="" loading="lazy" draggable={false} />
                    <span>Curitiba</span>
                  </div>
                  <p className="postal__autor">{d.autor}</p>
                  <dl>
                    <div><dt>Comida</dt><dd>{d.notas.comida} de 5</dd></div>
                    <div><dt>Serviço</dt><dd>{d.notas.servico} de 5</dd></div>
                    <div><dt>Ambiente</dt><dd>{d.notas.ambiente} de 5</dd></div>
                  </dl>
                </div>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
