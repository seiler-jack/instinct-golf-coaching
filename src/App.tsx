
import { BrowserRouter, Routes, Route } from 'react-router-dom'

import { MainLayout } from './components/layout/MainLayout'
import Home from './pages/Home'
import Philosophy from './pages/Philosophy'
import About from './pages/About'

function App() {
  return (
    <BrowserRouter>
      <MainLayout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/philosophy" element={<Philosophy />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </MainLayout>
    </BrowserRouter>
  )
}

export default App
