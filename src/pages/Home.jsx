import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import Nav from '../components/Nav'

const Home = () => {
  const navigate = useNavigate()
  const token = localStorage.getItem('fakestore_token') || sessionStorage.getItem('fakestore_token')
  
  const user = localStorage.getItem('fakestore_user') || sessionStorage.getItem('fakestore_user') || ''

  useEffect(() => {
    if (!token) {
      navigate('/')
    }
  }, [navigate, token])

  const handleLogout = () => {
    localStorage.removeItem('fakestore_token')
    localStorage.removeItem('fakestore_user')
    localStorage.removeItem('fakestore_email')
    sessionStorage.removeItem('fakestore_token')
    sessionStorage.removeItem('fakestore_user')
    sessionStorage.removeItem('fakestore_email')
    navigate('/')
  }

  return (
    <div className="flex flex-col min-h-screen bg-slate-50">
      <Nav />

      <div className="flex flex-1 items-center justify-center">
        <div className="max-w-3xl w-full text-center py-28">
          <h1 className="text-6xl font-extrabold text-slate-900 inline-block border-b-4 border-blue-500 pb-4">
            Bienvenido de vuelta!
          </h1>

          <div className="mt-6 text-3xl font-serif text-slate-600">{user || 'Usuario'}</div>

          <div className="mt-8">
            <button
              onClick={handleLogout}
              className="inline-block text-white px-3 py-2 rounded-full text-sm shadow-sm"
              style={{ background: '#C74DFF' }}
            >
              Cerrar sesión
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Home
