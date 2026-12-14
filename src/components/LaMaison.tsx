import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { img } from '../lib/util'
import { Foto } from './Foto'

export function LaMaison() {
  const ref = useRef<HTMLElement>(null)
  const parado = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const sobe = useTransform(scrollYProgress, [0, 1], [parado ? 0 : 14, parado ? 0 : -14])

  return (
    <section id="casa" className="casa" aria-labelledby="t-casa" ref={ref}>
      <div className="caixa casa__grade">
        <figure className="casa__alta">
          <Foto nome="escadaria" alt="Relógio de pêndulo em madeira ao lado da escadaria com corrimão de ferro trabalhado e mesa com cadeiras estofadas" sizes="(max-width: 860px) 92vw, 33vw" />
          <figcaption>O relógio de pêndulo, ao pé da escadaria</figcaption>
        </figure>

        <h2 id="t-casa">Uma pausa no ritmo da cidade</h2>

        <div className="casa__texto">
          <p>
            La Maison é um refúgio de inspiração francesa em Curitiba. Da porta para dentro, a avenida fica longe: há madeira escura nas
            paredes, espelhos em losango, cadeiras estofadas e um lustre de cristal no vão da escada.
          </p>
          <p>
            No jardim, a água corre pela boca de um leão, entre paredes de folhas. Repare na louça também. O azul que você vê
            nesta página saiu dela.
          </p>
          <img className="casa__gravura" src={img('gravura-fonte')} alt="" width={616} height={760} loading="lazy" />
        </div>

        <motion.figure className="casa__menor" style={{ y: sobe }}>
          <Foto nome="lustre" alt="Lustre de cristal sobre a escadaria, estantes com latas e caixas e uma Vespa vermelha no térreo" sizes="(max-width: 860px) 74vw, 33vw" />
          <figcaption>O lustre, a estante e a Vespa vermelha</figcaption>
        </motion.figure>

      </div>

      <blockquote className="caixa casa__frase">
        <p>“Espaço feito por pessoas, para pessoas com muito carinho! Doces, presentes e cafés.”</p>
      </blockquote>
    </section>
  )
}
