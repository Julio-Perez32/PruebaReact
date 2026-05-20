import { useState, useEffect, useRef } from 'react'

const PostForm = ({ initialData = {}, onSubmit, submitting = false, onClose }) => {
  const [title, setTitle] = useState(initialData.title || '')
  const [body, setBody] = useState(initialData.body || '')
  const [userId, setUserId] = useState(initialData.userId || '')
  const isEditing = Boolean(initialData && initialData.id)
  const overlayRef = useRef(null)

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose && onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])


  useEffect(() => {
    setTitle(initialData.title || '')
    setBody(initialData.body || '')
    setUserId(initialData.userId || '')
  }, [initialData])

  const handleOverlayClick = (e) => {
    if (e.target === overlayRef.current) onClose && onClose()
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const payload = { title: title.trim(), body: body.trim(), userId: Number(userId) || 1 }
    onSubmit && onSubmit(payload)
  }

  return (
    <div
      ref={overlayRef}
      onMouseDown={handleOverlayClick}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4 py-6"
      aria-modal="true"
      role="dialog"
    >
      <div className="w-full max-w-2xl rounded-xl bg-white p-8 shadow-xl">
        <h3 className="text-2xl font-extrabold text-slate-900">{isEditing ? 'Editar dato' : 'Nuevo dato'}</h3>

        <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
          <div>
            <label className="block text-sm font-medium text-slate-600">Titulo</label>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="mt-2 w-full rounded-md border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none shadow-sm"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-600">Descripción</label>
            <textarea
              value={body}
              onChange={(e) => setBody(e.target.value)}
              rows={5}
              className="mt-2 w-full rounded-md border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none shadow-sm"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-600">id de usuario</label>
            <input
              value={userId}
              onChange={(e) => setUserId(e.target.value)}
              placeholder="ejemplo: 1"
              className="mt-2 w-40 rounded-md border border-slate-200 bg-white px-3 py-2 text-slate-900 outline-none shadow-sm"
            />
          </div>

            <div className="mt-4 flex justify-end items-center gap-3">
            <button
              type="button"
              onClick={() => onClose && onClose()}
              className="rounded-md border border-slate-300 px-4 py-2 text-sm text-slate-700"
            >
              Cancelar
            </button>

            <button
              type="submit"
              disabled={submitting}
              className="rounded-md px-4 py-2 text-sm font-semibold text-white"
              style={{ background: '#C74DFF' }}
            >
                {submitting ? (isEditing ? 'Guardando...' : 'Agregando...') : isEditing ? 'Guardar' : 'Agregar'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default PostForm
