import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { cardapio, normalizar, preco, type Item } from '../data/cardapio'
import { contato } from '../data/casa'
import { Foto } from './Foto'
import { img } from '../lib/util'

const grupos = cardapio.flatMap((s) => s.grupos.map((g) => ({ ...g, secao: s })))

function Linha({ item, origem }: { item: Item; origem?: string }) {
  return (
    <li className="linha">
      <div className="linha__nome">
        <h3>{item.nome}</h3>
        {item.desc && <p>{item.desc}</p>}
        {item.aviso && item.precos.length > 0 && <p className="linha__aviso">{item.aviso}</p>}
        {origem && <p className="linha__origem">{origem}</p>}
      </div>
      <i aria-hidden="true" />
      <div className="linha__precos">
        {item.precos.length === 0 && <em>{item.aviso}</em>}
        {item.precos.map((p) => (
          <span key={p.valor + (p.volume ?? '')}>
            <small>{p.duplo && 'duplo '}{p.volume}</small>
            <b>{preco(p.valor)}</b>
          </span>
        ))}
      </div>
    </li>
  )
}

export function LaCarte() {
  const [gid, setGid] = useState('classicos')
  const [busca, setBusca] = useState('')
  const abas = useRef<HTMLDivElement>(null)
  const g = grupos.find((x) => x.id === gid)!
  const termo = normalizar(busca.trim())

  const achados = useMemo(
    () =>
      termo.length < 2
        ? null
        : grupos.flatMap((x) =>
            x.itens
              .filter((it) => normalizar(`${it.nome} ${it.desc ?? ''}`).includes(termo))
              .map((it) => ({ it, origem: x.secao.grupos.length > 1 ? `${x.secao.nome}, ${x.nome.toLowerCase()}` : x.secao.nome })),
          ),
    [termo],
  )

  useEffect(() => {
    const ouvir = (e: Event) => {
      setBusca('')
      setGid((e as CustomEvent<string>).detail)
    }
    window.addEventListener('carte', ouvir)
    return () => window.removeEventListener('carte', ouvir)
  }, [])

  // mantém a aba ativa visível na faixa rolável do mobile
  useEffect(() => {
    const faixa = abas.current
    const el = faixa?.querySelector<HTMLElement>('[aria-selected="true"]')
    if (faixa && el) faixa.scrollTo({ left: el.offsetLeft - faixa.clientWidth / 2 + el.clientWidth / 2, behavior: 'smooth' })
  }, [gid])

  const abrir = (id: string) => {
    setBusca('')
    setGid(id)
  }
  const teclas = (e: KeyboardEvent<HTMLDivElement>) => {
    const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]
    if (!d) return
    e.preventDefault()
    const n = (cardapio.indexOf(g.secao) + d + cardapio.length) % cardapio.length
    abrir(cardapio[n].grupos[0].id)
    e.currentTarget.querySelectorAll<HTMLElement>('[role=tab]')[n]?.focus()
  }

  return (
    <section id="cardapio" className="carte" aria-labelledby="t-carte">
      <div className="carte__papel">
        <header className="carte__topo">
          <div>
            <h2 id="t-carte">La Carte</h2>
            <p>Cardápio completo, com preços e volumes</p>
          </div>
          <label className="carte__busca">
            <span>Buscar por nome ou ingrediente</span>
            <input type="search" value={busca} onChange={(e) => setBusca(e.target.value)} placeholder="Canela, chai, quiche" autoComplete="off" />
          </label>
        </header>

        <div className="carte__faixa">
          <div className="carte__abas" role="tablist" aria-label="Categorias do cardápio" ref={abas} onKeyDown={teclas}>
            {cardapio.map((s) => {
              const on = !achados && s.id === g.secao.id
              return (
                <button
                  key={s.id} role="tab" type="button" id={`ca-${s.id}`} aria-selected={on} aria-controls="ca-painel"
                  tabIndex={s.id === g.secao.id ? 0 : -1} onClick={() => abrir(s.grupos[0].id)}
                >
                  {s.nome}
                  {on && <motion.span layoutId="carte-marca" className="carte__marca" transition={{ type: 'spring', stiffness: 380, damping: 36 }} />}
                </button>
              )
            })}
          </div>
        </div>

        <div className="carte__corpo" id="ca-painel" role="tabpanel" aria-label={achados ? 'Resultado da busca' : g.secao.nome}>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={achados ? 'busca' : g.id}
              className="carte__pagina"
              initial={{ opacity: 0, x: 14 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.18, ease: 'easeOut' }}
            >
              {achados ? (
                <>
                  <aside className="carte__lado">
                    <p className="carte__chamada" role="status">
                      {achados.length === 0
                        ? `Não há “${busca.trim()}” no cardápio. Tente outro ingrediente ou pergunte à equipe.`
                        : `${achados.length} ${achados.length === 1 ? 'item' : 'itens'} com “${busca.trim()}”`}
                    </p>
                    <button type="button" className="elo" onClick={() => setBusca('')}>Limpar busca</button>
                  </aside>
                  <ul className="carte__lista">{achados.map(({ it, origem }) => <Linha key={origem + it.nome} item={it} origem={origem} />)}</ul>
                </>
              ) : (
                <>
                  <aside className="carte__lado">
                    {g.secao.grupos.length > 1 && (
                      <div className="carte__subs" role="group" aria-label={`Tipos em ${g.secao.nome}`}>
                        {g.secao.grupos.map((x) => (
                          <button key={x.id} type="button" aria-pressed={x.id === g.id} onClick={() => abrir(x.id)}>{x.nome}</button>
                        ))}
                      </div>
                    )}
                    <p className="carte__chamada">{g.chamada}</p>
                    {g.foto ? (
                      <figure>
                        <Foto nome={g.foto.src} alt={g.foto.alt} sizes="280px" />
                        <figcaption>Foto ilustrativa</figcaption>
                      </figure>
                    ) : (
                      <img className="carte__gravura" src={img('carruagem-azul')} width={520} height={256} alt="" loading="lazy" />
                    )}
                  </aside>
                  <div>
                    <ul className="carte__lista" aria-label={g.nome}>{g.itens.map((it) => <Linha key={it.nome} item={it} />)}</ul>
                    {g.observacao && <p className="carte__obs">{g.observacao}</p>}
                  </div>
                </>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        <footer className="carte__pe">
          <p>Itens e preços sujeitos à disponibilidade do dia. Em caso de alergia ou restrição, fale com a equipe antes de pedir.</p>
          <a className="botao botao--bordo" href={contato.href} target="_blank" rel="noopener noreferrer">Tirar dúvida no {contato.canal}</a>
        </footer>
      </div>
    </section>
  )
}
