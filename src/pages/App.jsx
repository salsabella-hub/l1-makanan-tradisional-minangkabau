import { Routes, Route, NavLink } from 'react-router'
import Beranda from './beranda.jsx'
// import Menu from './Menu'
// import Detail from './Detail'
// import Filosofi from './Filosofi'
// import Kuis from './Kuis'
 
export default function App() {
  return (
    <>
      <nav className="flex gap-4 bg-hitam p-4 text-santan">
        <NavLink to="/">Beranda</NavLink>
        <NavLink to="/menu">Menu</NavLink>
        <NavLink to="/filosofi">Filosofi</NavLink>
        <NavLink to="/kuis">Kuis</NavLink>
      </nav>
 
      <Routes>
        <Route path="/" element={<Beranda />} />
        <Route path="/menu" element={<Menu />} />
        <Route path="/menu/:slug" element={<Detail />} />
        <Route path="/filosofi" element={<Filosofi />} />
        <Route path="/kuis" element={<Kuis />} />
        <Route path="*" element={<p>Halaman tidak ditemukan</p>} />
      </Routes>
    </>
  )
}
