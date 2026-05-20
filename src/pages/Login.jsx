import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

const users = [
  {
    id: 1,
    email: 'pepon@gmail.com',
    username: 'pepon',
    password: 'password123'
  }
]

const Login = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [rememberMe, setRememberMe] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    const token = localStorage.getItem('fakestore_token') || sessionStorage.getItem('fakestore_token')
    if (token) {
      navigate('/home')
    }
  }, [navigate])

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')

    if (!email.trim() || !password) {
      setError('Por favor completa email y contraseña.')
      return
    }

    setLoading(true)

    try {
      const user = users.find(
        (item) => item.email.toLowerCase() === email.trim().toLowerCase() && item.password === password
      )

      if (!user) {
        throw new Error('Email o contraseña incorrectos.')
      }

      const token = `token-${user.id}-${Date.now()}`
      const storage = rememberMe ? localStorage : sessionStorage
      storage.setItem('fakestore_token', token)
      storage.setItem('fakestore_user', user.username)
      storage.setItem('fakestore_email', user.email)

      navigate('/home')
    } catch (error_) {
      setError(error_.message || 'Error al iniciar sesión. Intenta nuevamente.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-white flex items-center justify-center px-6">
      <div className="mx-auto w-full max-w-lg">
        <div className="bg-white rounded-md p-10 shadow-lg border border-slate-100">
                <h2 className="text-2xl font-extrabold text-slate-900">Inicio de sesión</h2>
                <p className="mt-1 text-sm text-slate-500">inicia sesion papu</p>

                <form className="mt-6 space-y-5" onSubmit={handleSubmit}>
                  <div>
                    <label className="block text-xs font-medium text-slate-600">Email</label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="pepon@gmail.com"
                      className="mt-2 w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none focus:ring-2 focus:ring-purple-300"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-600">Contraseña</label>
                    <input
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Password"
                      className="mt-2 w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none focus:ring-2 focus:ring-purple-300"
                      required
                    />
                  </div>

                  {error && (
                    <div className="rounded-md border border-red-200 bg-red-50 px-4 py-2 text-sm text-red-700" role="alert" aria-live="polite">
                      {error}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full rounded-lg px-4 py-3 text-sm font-semibold text-white shadow-sm transition disabled:opacity-60 hover:brightness-95"
                    style={{ background: '#C74DFF' }}
                  >
                    {loading ? 'Ingresando...' : 'iniciar'}
                  </button>
                </form>
        </div>
      </div>
    </div>
  )
}

export default Login
