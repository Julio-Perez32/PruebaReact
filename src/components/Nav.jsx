import { Link, useLocation } from 'react-router-dom'

const Nav = () => {
  const location = useLocation()
  const isHome = location.pathname === '/home' || location.pathname === '/'
  const isTitles = location.pathname.startsWith('/titles')

  return (
    <nav style={{ background: '#C74DFF' }}>
      <div className="container mx-auto px-4 py-2 flex justify-end items-center gap-3">
        <Link
          to="/home"
          className={`px-3 py-1 rounded-md text-slate-900 transition-colors duration-200 ${
            isHome ? 'bg-[#E4A1FF] ring-1 ring-slate-200' : 'bg-transparent'
          }`}
          aria-current={isHome ? 'page' : undefined}
        >
          Casita
        </Link>

        <Link
          to="/titles"
          className={`px-3 py-1 rounded-md text-slate-900 transition-colors duration-200 ${
            isTitles ? 'bg-[#E4A1FF] ring-1 ring-slate-200' : 'bg-transparent'
          }`}
          aria-current={isTitles ? 'page' : undefined}
        >
          Titulos
        </Link>
      </div>
    </nav>
  )
}

export default Nav
