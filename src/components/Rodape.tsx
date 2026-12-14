import { useRef } from 'react'
import { cardapio } from '../data/cardapio'
import { casa, contato, horarios } from '../data/casa'
import { faixa, img } from '../lib/util'
import { links } from './Navbar'

export function Rodape() {
  const priv = useRef<HTMLDialogElement>(null)
  const { endereco: e, estacionamento: p } = casa

  return (
    <footer className="rodape">
      <div className="caixa">
        <div className="rodape__topo">
          <span className="medalha medalha--oval"><img src={img('gravura-fonte')} width={616} height={760} alt="" loading="lazy" /></span>
          <img className="rodape__logo" src={img('logo-cream')} width={720} height={281} alt="Maison Lalisse, est 2022" loading="lazy" />
          <span className="medalha medalha--oval"><img src={img('gravura-boleira')} width={340} height={298} alt="" loading="lazy" /></span>
        </div>

        <nav className="rodape__nav" aria-label="Rodapé">
          {links.map((l) => <a key={l.id} href={`#${l.id}`}>{l.pt ?? l.nome}</a>)}
        </nav>

        <div className="rodape__colunas">
          <section>
            <h2>Visite</h2>
            <address>{e.rua}<br />{e.bairro}</address>
            <p>Terça a sábado, {faixa(horarios[2].abre)}<br />Segunda e domingo, fechado</p>
            <a href={casa.mapa.rota} target="_blank" rel="noopener noreferrer">Traçar rota</a>
          </section>
          <section>
            <h2>La Carte</h2>
            <ul>
              {cardapio.map((s) => (
                <li key={s.id}>
                  <a href="#cardapio" onClick={() => window.dispatchEvent(new CustomEvent('carte', { detail: s.grupos[0].id }))}>{s.nome}</a>
                </li>
              ))}
            </ul>
          </section>
          <section>
            <h2>Contato</h2>
            <a className="rodape__insta" href={casa.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram da Maison Lalisse, @maisonlalisse">
              <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                <rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4.2" /><circle cx="17.3" cy="6.7" r="1" fill="currentColor" stroke="none" />
              </svg>
              @maisonlalisse
            </a>
            <p>Telefone<br /><span className="nq">{casa.telefone}</span></p>
          </section>
          <section>
            <h2>Estacionamento</h2>
            <p>{p.nome.replace('Estacionamento ', '')}, conveniado<br />{p.endereco}</p>
            <p>{p.cortesia} por conta da casa para consumo acima de <span className="nq">{p.consumo}</span></p>
          </section>
        </div>

        <div className="rodape__fim">
          <p>© {new Date().getFullYear()} Maison Lalisse</p>
          <button type="button" onClick={() => priv.current?.showModal()}>Privacidade</button>
          <a className="rodape__or7" href="https://lorenzo-or7.github.io/" target="_blank" rel="noopener noreferrer">
            <img src={img('or7-assinatura')} width={1000} height={138} alt="Or7, idealizado e desenvolvido por Lorenzo Orsetti" loading="lazy" />
          </a>
        </div>
      </div>

      <dialog ref={priv} className="privacidade" aria-labelledby="t-priv" onClick={(ev) => ev.target === priv.current && priv.current?.close()}>
        <div>
          <h2 id="t-priv">Privacidade</h2>
          <p>Este site não tem cadastro, formulários, cookies próprios nem ferramentas de análise de visitas. O que você digita na busca do cardápio fica no seu navegador.</p>
          <p>O mapa é do Google e só carrega se você tocar em “Ver o mapa aqui”. Nesse momento, o Google recebe dados como o seu endereço IP, conforme a política dele.</p>
          <p>Os links de {contato.canal === 'Instagram' ? 'Instagram' : 'WhatsApp, Instagram'}, rota e avaliações abrem serviços externos, cada um com as próprias regras. O serviço que hospeda o site pode registrar dados técnicos de acesso.</p>
          <button type="button" className="botao" onClick={() => priv.current?.close()}>Fechar</button>
        </div>
      </dialog>
    </footer>
  )
}
