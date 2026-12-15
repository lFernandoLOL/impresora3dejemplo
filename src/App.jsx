import { useCallback, useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Marquee from './components/Marquee'
import BusinessModels from './components/BusinessModels'
import Catalog from './components/Catalog'
import ProductModal from './components/ProductModal'
import Configurator from './components/Configurator'
import WhyPrinted from './components/WhyPrinted'
import Materials from './components/Materials'
import Process from './components/Process'
import CartDrawer from './components/CartDrawer'
import Footer from './components/Footer'
import Toast from './components/Toast'

export default function App() {
  const [filters, setFilters] = useState({ category: 'all', model: 'all', query: '', sort: 'featured' })
  const [configTab, setConfigTab] = useState('personalizado')
  const [selected, setSelected] = useState(null)

  // Navegación interna: hace scroll a una sección y opcionalmente fija filtros / pestaña
  const goTo = useCallback((section, opts = {}) => {
    if (opts.filter) setFilters((f) => ({ ...f, model: opts.filter, category: 'all', query: '' }))
    if (opts.category) setFilters((f) => ({ ...f, category: opts.category, model: 'all' }))
    if (opts.tab) setConfigTab(opts.tab)
    requestAnimationFrame(() => document.getElementById(section)?.scrollIntoView({ behavior: 'smooth', block: 'start' }))
  }, [])

  return (
    <div className="min-h-screen overflow-x-hidden">
      <Navbar goTo={goTo} onSearch={(query) => { setFilters((f) => ({ ...f, query })); goTo('tienda') }} />
      <main>
        <Hero goTo={goTo} />
        <Marquee />
        <BusinessModels goTo={goTo} />
        <Catalog filters={filters} setFilters={setFilters} onOpen={setSelected} />
        <Configurator tab={configTab} setTab={setConfigTab} />
        <WhyPrinted />
        <Materials />
        <Process goTo={goTo} />
      </main>
      <Footer goTo={goTo} />
      {selected && <ProductModal product={selected} onClose={() => setSelected(null)} />}
      <CartDrawer />
      <Toast />
    </div>
  )
}
