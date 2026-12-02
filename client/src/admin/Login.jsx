import { useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { errMsg } from '../api/client'

export default function Login() {
  const { admin, loading, login } = useAuth()
  const nav = useNavigate()
  const [err, setErr] = useState('')
  const [busy, setBusy] = useState(false)
  if (!loading && admin) return <Navigate to="/admin" replace />

  async function submit(e) {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    setBusy(true); setErr('')
    try { await login(f.get('email'), f.get('password')); nav('/admin') }
    catch (x) { setErr(errMsg(x, 'Login failed')) }
    finally { setBusy(false) }
  }
  return (
    <div className="grid min-h-screen place-items-center p-5">
      <meta name="robots" content="noindex" />
      <form onSubmit={submit} className="card w-full max-w-sm space-y-4 p-8">
        <h1 className="text-2xl font-bold">Admin login</h1>
        <label className="block text-sm font-bold">Email<input name="email" type="email" required autoComplete="username" className="input mt-1 font-normal" /></label>
        <label className="block text-sm font-bold">Password<input name="password" type="password" required autoComplete="current-password" className="input mt-1 font-normal" /></label>
        {err && <p role="alert" className="text-sm text-red-500">{err}</p>}
        <button className="btn w-full" disabled={busy}>{busy ? 'Signing in…' : 'Sign in'}</button>
      </form>
    </div>
  )
}
