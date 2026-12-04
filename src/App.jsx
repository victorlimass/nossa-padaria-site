import { Route, Routes, useLocation } from 'react-router-dom'
import { AnimatePresence, MotionConfig, motion } from 'motion/react'
import { BackToTop, Footer, Header, ScrollManager } from './components/Layout'
import Home from './pages/Home'
import Plano from './pages/Plano'
import Instagram from './pages/Instagram'
import Vendas from './pages/Vendas'
import Marca from './pages/Marca'
import Perfil from './pages/Perfil'

function Page({ children }) {
  return (
    <motion.main id="conteudo-principal" tabIndex={-1} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}>
      {children}
    </motion.main>
  )
}

export default function App() {
  const loc = useLocation()
  return (
    <MotionConfig reducedMotion="user">
      <a href="#conteudo-principal" className="skip" onClick={(e) => { e.preventDefault(); document.getElementById('conteudo-principal')?.focus() }}>Pular para o conteúdo</a>
      <Header />
      <ScrollManager />
      <AnimatePresence mode="wait">
        <Routes location={loc} key={loc.pathname}>
          <Route path="/" element={<Page><Home /></Page>} />
          <Route path="/plano" element={<Page><Plano /></Page>} />
          <Route path="/instagram" element={<Page><Instagram /></Page>} />
          <Route path="/vendas" element={<Page><Vendas /></Page>} />
          <Route path="/marca" element={<Page><Marca /></Page>} />
          <Route path="/perfil" element={<Page><Perfil /></Page>} />
          <Route path="*" element={<Page><Home /></Page>} />
        </Routes>
      </AnimatePresence>
      <Footer />
      <BackToTop />
    </MotionConfig>
  )
}
