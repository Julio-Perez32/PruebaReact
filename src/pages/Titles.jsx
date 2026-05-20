import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import Nav from '../components/Nav'
import ConfirmModal from '../components/ConfirmModal'
import PostForm from '../components/PostForm'

const Titles = () => {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [searchTerm, setSearchTerm] = useState('')
  const [currentPage, setCurrentPage] = useState(1)
  const itemsPerPage = 10
  const navigate = useNavigate()
  const token = localStorage.getItem('fakestore_token') || sessionStorage.getItem('fakestore_token')

  const filteredProducts = products.filter((product) => {
    const query = searchTerm.trim().toLowerCase()
    if (!query) return true
    return [product.title, product.body]
      .join(' ')
      .toLowerCase()
      .includes(query)
  })

  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / itemsPerPage))
  const startIndex = (currentPage - 1) * itemsPerPage
  const currentProducts = filteredProducts.slice(startIndex, startIndex + itemsPerPage)

  useEffect(() => {
    if (!token) {
      navigate('/')
      return
    }

    const fetchProducts = async () => {
      try {
        const response = await fetch('https://jsonplaceholder.typicode.com/posts')
        if (!response.ok) {
          throw new Error('Error al cargar los títulos')
        }

        const data = await response.json()
        setProducts(data.map((p) => ({ ...p, source: 'api' })))
      } catch (err) {
        setError(err.message || 'No se pudieron cargar los títulos')
      } finally {
        setLoading(false)
      }
    }

    fetchProducts()
  }, [navigate, token])

  const handlePageChange = (page) => {
    setCurrentPage(page)
  }


  const confirmDeleteProduct = async () => {
    if (!productToDelete) return

    setProductError('')
    setProductSuccess('')
    setShowDeleteConfirm(false)

    setProducts((prev) => prev.filter((p) => p.id !== productToDelete))
    setProductSuccess('Elemento eliminado correctamente.')
    setProductToDelete(null)
  }

  const cancelDeleteProduct = () => {
    setShowDeleteConfirm(false)
    setProductToDelete(null)
  }

  const [showProductForm, setShowProductForm] = useState(false)
  const [productSubmitting, setProductSubmitting] = useState(false)
  const [productError, setProductError] = useState('')
  const [productSuccess, setProductSuccess] = useState('')
  const [editingProduct, setEditingProduct] = useState(null)
  const [loadingProductDetail, setLoadingProductDetail] = useState(false)
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)
  const [productToDelete, setProductToDelete] = useState(null)


  useEffect(() => {
    if (!productError && !productSuccess) return
    const t = setTimeout(() => {
      setProductError('')
      setProductSuccess('')
    }, 5000)
    return () => clearTimeout(t)
  }, [productError, productSuccess])
  return (
    <div className="min-h-screen bg-slate-50">
      {token && <Nav />}

      <main className="container mx-auto px-4 py-8">
        {productError && <div className="mb-4 rounded-2xl bg-rose-50 px-4 py-3 text-rose-700">{productError}</div>}
        {productSuccess && <div className="mb-4 rounded-2xl bg-emerald-50 px-4 py-3 text-emerald-700">{productSuccess}</div>}

        {showProductForm && (
          <PostForm
            initialData={editingProduct || {}}
            onSubmit={async (payload) => {
              setProductSubmitting(true)
              try {
                if (editingProduct) {
                  const resp = await fetch(`https://jsonplaceholder.typicode.com/posts/${editingProduct.id}`, {
                    method: 'PUT',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(payload),
                  })
                  const data = await resp.json()
                  setProducts((prev) => prev.map((p) => (p.id === editingProduct.id ? { ...p, ...data, source: p.source || 'local' } : p)))
                  setProductSuccess('Elemento actualizado correctamente.')
                  setEditingProduct(null)
                  setShowProductForm(false)
                } else {
                  const resp = await fetch('https://jsonplaceholder.typicode.com/posts', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(payload),
                  })
                  const data = await resp.json()
                  setProducts((prev) => [{ ...data, source: 'local' }, ...(prev || [])])
                  setProductSuccess('Elemento creado correctamente.')
                  setShowProductForm(false)
                }
              } catch (err) {
                setProductError(err.message || 'Error creando/actualizando elemento')
              } finally {
                setProductSubmitting(false)
              }
            }}
            submitting={productSubmitting || loadingProductDetail}
            onClose={() => {
              setShowProductForm(false)
              setEditingProduct(null)
            }}
          />
        )}

        <ConfirmModal
          title="Confirmar eliminación"
          message="¿Estás seguro de que deseas eliminar este producto? Esta acción no se puede deshacer."
          isOpen={showDeleteConfirm}
          isDangerous={true}
          onConfirm={confirmDeleteProduct}
          onCancel={cancelDeleteProduct}
        />

        <div className="overflow-hidden rounded-3xl bg-white shadow-lg ring-1 ring-slate-200">
          <div className="px-6 py-6 bg-white border-b">
            <div className="flex items-start justify-between">
              <h2 className="text-3xl font-serif text-slate-900">crud de titulo con body</h2>
              <div>
                <button
                  onClick={() => setShowProductForm(true)}
                  className="rounded-full bg-[#C74DFF] text-white px-3 py-1 text-sm"
                >
                  Nuevo dato
                </button>
              </div>
            </div>
          </div>

          <div className="p-4">
            {loading ? (
              <div className="flex items-center justify-center py-20 text-slate-500">Cargando productos...</div>
            ) : error ? (
              <div className="rounded-2xl bg-rose-50 px-4 py-6 text-rose-700">{error}</div>
            ) : (
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-slate-200 text-left">
                  <thead className="bg-slate-50">
                    <tr>
                      <th className="px-6 py-3 text-sm font-semibold uppercase tracking-wide text-slate-500">userId</th>
                      <th className="px-6 py-3 text-sm font-semibold uppercase tracking-wide text-slate-500">id</th>
                      <th className="px-6 py-3 text-sm font-semibold uppercase tracking-wide text-slate-500">title</th>
                      <th className="px-6 py-3 text-sm font-semibold uppercase tracking-wide text-slate-500">body</th>
                      <th className="px-6 py-3 text-sm font-semibold uppercase tracking-wide text-slate-500">Acciones</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 bg-white">
                    {currentProducts.map((item) => (
                      <tr key={item.id} className="hover:bg-slate-50">
                        <td className="px-6 py-4 align-top text-sm text-slate-700">{item.userId}</td>
                        <td className="px-6 py-4 align-top text-sm text-slate-700">{item.id}</td>
                        <td className="px-6 py-4 align-top text-sm text-slate-700 max-w-xl wrap-break-word">{item.title}</td>
                        <td className="px-6 py-4 align-top text-sm text-slate-600 max-w-2xl wrap-break-word">{item.body}</td>
                        <td className="px-6 py-4 align-top text-sm text-slate-700">
                          <div className="flex items-center gap-3">
                            <button
                              type="button"
                              onClick={() => {
                                setEditingProduct(item)
                                setShowProductForm(true)
                              }}
                              className="text-slate-900 px-2 py-1"
                            >
                              ✏️
                            </button>
                            <button
                              type="button"
                              onClick={() => { setProductToDelete(item.id); setShowDeleteConfirm(true); }}
                              className="text-rose-600 px-2 py-1"
                            >
                              🗑️
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>

                <div className="mt-6 flex flex-col gap-3 rounded-3xl bg-slate-50 px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="text-sm text-slate-600">
                    Página {currentPage} de {totalPages}
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handlePageChange(Math.max(1, currentPage - 1))}
                      disabled={currentPage === 1}
                      className="rounded-2xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-400"
                    >
                      Anterior
                    </button>

                    {[...Array(totalPages)].map((_, index) => {
                      const page = index + 1
                      return (
                        <button
                          key={page}
                          type="button"
                          onClick={() => handlePageChange(page)}
                          className={`rounded-2xl px-4 py-2 text-sm font-medium transition ${
                            currentPage === page
                              ? 'bg-indigo-600 text-white shadow-sm'
                              : 'bg-white text-slate-700 hover:bg-slate-100'
                          }`}
                        >
                          {page}
                        </button>
                      )
                    })}

                    <button
                      type="button"
                      onClick={() => handlePageChange(Math.min(totalPages, currentPage + 1))}
                      disabled={currentPage === totalPages}
                      className="rounded-2xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-400"
                    >
                      Siguiente
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  )
}

export default Titles
