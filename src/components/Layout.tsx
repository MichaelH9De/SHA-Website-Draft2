import { Outlet } from 'react-router-dom'
import { useEffect, useState } from 'react'
import Navbar from './Navbar'
import Footer from './Footer'

export default function Layout() {
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  return (
    <div className="site-shell">
      <div className="site-backdrop site-backdrop--one" aria-hidden="true" />
      <div className="site-backdrop site-backdrop--two" aria-hidden="true" />
      <Navbar open={menuOpen} onToggle={() => setMenuOpen((value) => !value)} onClose={() => setMenuOpen(false)} />
      <main className="page-content">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
