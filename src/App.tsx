
import { BrowserRouter, Routes, Route } from 'react-router-dom'

import { MainLayout } from './components/layout/MainLayout'
import Home from './pages/Home'
import Philosophy from './pages/Philosophy'
import Coaching from './pages/Coaching'
import About from './pages/About'
import Contact from './pages/Contact'
import { ContactModalProvider } from './components/forms/ContactModalContext'

function App() {
  return (
    <BrowserRouter>
      <ContactModalProvider>
        <MainLayout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/philosophy" element={<Philosophy />} />
            <Route path="/coaching" element={<Coaching />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </MainLayout>
      </ContactModalProvider>
    </BrowserRouter>
  )
}

export default App
