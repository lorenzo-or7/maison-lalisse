import { lazy, Suspense } from 'react'
import { MotionConfig } from 'motion/react'
import { recursos } from './data/recursos'
import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { Vitrine } from './components/Vitrine'
import { LaCarte } from './components/LaCarte'
import { LaMaison } from './components/LaMaison'
import { Galeria } from './components/Galeria'
import { Depoimentos } from './components/Depoimentos'
import { Visite } from './components/Visite'
import { Rodape } from './components/Rodape'

// o código, o CSS e as imagens do piano só são baixados se o recurso estiver ativo
const Experiencia = lazy(() => import('./components/Experiencia').then((m) => ({ default: m.Experiencia })))

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <a className="pular" href="#conteudo">Ir para o conteúdo</a>
      <Navbar />
      <main id="conteudo">
        <Hero />
        <Vitrine />
        <LaCarte />
        <LaMaison />
        {recursos.showPianoExperience && (
          <div id="experiencia"><Suspense fallback={null}><Experiencia /></Suspense></div>
        )}
        <Galeria />
        <Depoimentos />
        <Visite />
      </main>
      <Rodape />
    </MotionConfig>
  )
}
