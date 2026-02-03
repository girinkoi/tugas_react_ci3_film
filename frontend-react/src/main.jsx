import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import Navbar from './component/Navbar.jsx'
import App from './App.jsx'
import Tambah from './pages/Tambah.jsx'
import Edit from './pages/Edit.jsx'
import { BrowserRouter, Routes, Route } from 'react-router';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/tambah" element={<Tambah />} />
        <Route path="/edit/:id" element={<Edit />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
