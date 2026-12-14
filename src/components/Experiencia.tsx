import { useState } from 'react'
import { img } from '../lib/util'
import { contato } from '../data/casa'
import { Foto } from './Foto'
import '../styles/experiencia.css'

type Tecla = { id: string; nome: string; sustenido: boolean; texto: string; foto?: string; alt?: string; pos?: string }

/** Seis momentos, seis teclas. Os sustenidos seguem o desenho do teclado, de dó a lá. */
const teclas: Tecla[] = [
  { id: 'brunch', nome: 'Brunch', sustenido: true, texto: 'Mesa cheia e sem hora para levantar. A casa aceita reservas, e para o brunch elas são recomendadas.', foto: 'mesa' },
  { id: 'cha', nome: 'Chá da tarde', sustenido: true, texto: 'Chai, Twinings ou mate com limão, com pãezinhos, geleia e manteiga ao lado.', foto: 'foto-boleira', alt: 'Boleira da Maison com pãezinhos e potes de geleia e manteiga', pos: '50% 78%' },
  { id: 'cafe', nome: 'Café', sustenido: false, texto: 'Um espresso rápido entre dois compromissos ou um cappuccino que dura a tarde inteira.', foto: 'foto-latte', alt: 'Leite sendo vertido em café na xícara com monograma' },
  { id: 'confeitaria', nome: 'Confeitaria', sustenido: true, texto: 'Doces e brownies atrás do vidro do balcão. A escolha muda conforme o dia.', foto: 'foto-brownie', alt: 'Brownie com gotas de chocolate em prato de borda azul' },
  { id: 'encontros', nome: 'Encontros', sustenido: true, texto: 'Sofá capitonê, mesas pequenas e espelhos na parede, para a conversa render.', foto: 'madeira', alt: 'Salão revestido de madeira, com sofá capitonê, espelhos e banquetas junto à janela', pos: '30% 85%' },
  { id: 'piano', nome: 'Piano ao vivo', sustenido: false, texto: 'Há dias em que o piano acompanha o café. Pergunte à equipe quando será a próxima vez.' },
]

function Pauta() {
  return (
    <svg viewBox="0 95 560 250" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <g fill="none" stroke="#BA9B65" strokeWidth="1.5">
        {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M0 ${170 + i * 26}C150 ${110 + i * 26} 330 ${260 + i * 26} 560 ${150 + i * 26}`} />)}
      </g>
      <g fill="#F4EFE5" stroke="#F4EFE5" strokeWidth="3.5">
        {[[96, 205, 1], [176, 232, 1], [300, 226, 0], [372, 262, 0], [470, 212, 1]].map(([x, y, colchete]) => (
          <g key={x}>
            <ellipse cx={x} cy={y} rx="13" ry="9.5" transform={`rotate(-22 ${x} ${y})`} stroke="none" />
            <path d={`M${x + 11.5} ${y - 4}v-78`} fill="none" />
            {colchete === 1 && <path d={`M${x + 11.5} ${y - 82}q4 20 22 30q8 8 2 24q-2 -18 -24 -28z`} stroke="none" />}
          </g>
        ))}
        <path d="M311 142L384.5 178v11L311 153z" stroke="none" />
      </g>
    </svg>
  )
}

export function Experiencia() {
  const [a, setA] = useState(0)
  return (
    <section className="exp" aria-labelledby="t-exp">
      <div className="caixa">
        <header className="exp__topo">
          <h2 id="t-exp">À mesa, sem pressa</h2>
          <p>Seis jeitos de passar um tempo na Maison. Toque uma tecla.</p>
        </header>

        <div className="piano">
          {teclas.map((t, i) => (
            <div key={t.id} className={`tecla ${i === a ? 'tecla--on' : ''} ${t.sustenido ? 'tecla--sustenido' : ''}`}>
              <h3>
                <button type="button" aria-expanded={i === a} aria-controls={`tc-${t.id}`} onClick={() => setA(i)}><span>{t.nome}</span></button>
              </h3>
              <div className="tecla__cena" id={`tc-${t.id}`} inert={i !== a}>
                <div className="tecla__midia">
                  {t.foto === 'mesa' ? (
                    <img src={img('mesa-a')} width={684} height={330} alt="Mesa vista de cima com croissant, café com leite e brownie em pratos de borda azul" loading="lazy" />
                  ) : t.foto ? (
                    <Foto nome={t.foto} alt={t.alt!} pos={t.pos} sizes="(max-width: 860px) 92vw, 620px" />
                  ) : (
                    <Pauta />
                  )}
                </div>
                <p>{t.texto}</p>
              </div>
            </div>
          ))}
        </div>

        <p className="exp__pe">
          Vem em grupo ou para o brunch?{' '}
          <a className="elo elo--creme" href={contato.href} target="_blank" rel="noopener noreferrer">Consulte a reserva no {contato.canal}</a>
        </p>
      </div>
    </section>
  )
}
