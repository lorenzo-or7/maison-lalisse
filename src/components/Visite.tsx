import { useRef, useState } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { casa, contato, horarios, perguntas } from '../data/casa'
import { faixa, img, useSituacao } from '../lib/util'
import { Foto } from './Foto'

const ordem = [1, 2, 3, 4, 5, 6, 0]

export function Visite() {
  const { hoje, aberto, texto } = useSituacao()
  const [mapa, setMapa] = useState(false)
  const { endereco: e, estacionamento: p } = casa

  // a carruagem vem chegando à casa conforme a página rola
  const estrada = useRef<HTMLDivElement>(null)
  const parado = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: estrada, offset: ['start end', 'start 0.2'] })
  const x = useTransform(scrollYProgress, [0, 1], [parado ? 0 : 380, 0])

  return (
    <section id="visite" className="visite" aria-labelledby="t-visite">
      <div className="caixa">
        <div className="visite__topo" ref={estrada}>
          <h2 id="t-visite">Venha viver a Maison</h2>
          <motion.img style={{ x }} src={img('carruagem-azul')} width={520} height={256} alt="" loading="lazy" />
        </div>
        <div className="visite__grade">
          <div className="visite__foto">
            {mapa ? (
              <>
              <p className="visite__espera">Carregando o mapa do Google</p>
              <iframe src={casa.mapa.embed} title="Mapa com a localização da Maison Lalisse" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
              </>
            ) : (
              <Foto nome="fachada" alt="Fachada da Maison Lalisse com letreiro, toldos azul-marinho e floreiras" sizes="(max-width: 860px) 92vw, 34vw" />
            )}
            <button type="button" className="botao botao--creme botao--mini" onClick={() => setMapa((v) => !v)}>
              {mapa ? 'Ver a fachada' : 'Ver o mapa aqui'}
            </button>
          </div>

          <div className="visite__dados">
            <p className="visite__agora"><span className={`ponto ${aberto ? 'ponto--on' : ''}`} aria-hidden="true" />{texto}</p>
            <address>{e.rua}<small>{e.bairro}, {e.cep}</small></address>
            <table>
              <caption className="so-leitor">Horário de funcionamento</caption>
              <tbody>
                {ordem.map((d) => (
                  <tr key={d} className={d === hoje ? 'hoje' : undefined}>
                    <th scope="row">{horarios[d].dia}{d === hoje && <span className="so-leitor"> (hoje)</span>}</th>
                    <td>{faixa(horarios[d].abre)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="visite__miudo">Em feriados, confirme o horário antes de vir. <span className="nq">Telefone: {casa.telefone}</span></p>
            <div className="visite__acoes">
              <a className="botao" href={casa.mapa.rota} target="_blank" rel="noopener noreferrer">Traçar rota</a>
              <a className="elo" href={contato.href} target="_blank" rel="noopener noreferrer">{contato.rotulo}</a>
            </div>
          </div>

          <aside className="placa" aria-labelledby="t-placa">
            <div className="placa__e" aria-hidden="true">E</div>
            <h3 id="t-placa">Estacionamento conveniado</h3>
            <p className="placa__regra">Consumo acima de <b>{p.consumo}</b> dá direito a <b>{p.cortesia}</b> por conta da casa.</p>
            <p>{p.nome}<br />{p.endereco}</p>
            <a className="elo elo--creme" href={p.rota} target="_blank" rel="noopener noreferrer">Rota até lá</a>
          </aside>
        </div>

        <div className="duvidas">
          <h3>Antes de vir</h3>
          <div>
            {perguntas.map((q) => (
              <details key={q.p} name="duvidas">
                <summary>{q.p}</summary>
                <p>{q.r}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
