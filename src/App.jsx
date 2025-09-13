import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Home from './pages/Home'
import ContentOutline from './pages/ContentOutline'
import ContentRepurposer from './pages/ContentRepurposer'
import CaptionOptimizer from './pages/CaptionOptimizer'
import OutreachTemplates from './pages/OutreachTemplates'
import Pricing from './pages/Pricing'

function App() {
  return (
    <div className="min-h-screen bg-bg">
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/outline" element={<ContentOutline />} />
          <Route path="/repurpose" element={<ContentRepurposer />} />
          <Route path="/optimize" element={<CaptionOptimizer />} />
          <Route path="/outreach" element={<OutreachTemplates />} />
          <Route path="/pricing" element={<Pricing />} />
        </Routes>
      </main>
    </div>
  )
}

export default App