import { createContext, useContext, useEffect, useState, useCallback } from 'react'
import { api } from '../api/client'

const Ctx = createContext(null)

export function AuthProvider({ children }) {
  const [admin, setAdmin] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.get('/auth/me').then((r) => setAdmin(r.data)).catch(() => setAdmin(null)).finally(() => setLoading(false))
  }, [])

  const login = useCallback(async (email, password) => {
    const { data } = await api.post('/auth/login', { email, password })
    setAdmin(data)
  }, [])
  const logout = useCallback(async () => {
    await api.post('/auth/logout').catch(() => {})
    setAdmin(null)
  }, [])

  return <Ctx.Provider value={{ admin, loading, login, logout }}>{children}</Ctx.Provider>
}
export const useAuth = () => useContext(Ctx)
