"use client"
import { useCallback } from 'react'

const TOKEN_KEY = 'smartyard_token'

export default function useAuth() {
  const getToken = useCallback(() => {
    if (typeof window === 'undefined') return null
    return localStorage.getItem(TOKEN_KEY)
  }, [])

  const setToken = useCallback((token: string | null) => {
    if (typeof window === 'undefined') return
    if (!token) localStorage.removeItem(TOKEN_KEY)
    else localStorage.setItem(TOKEN_KEY, token)
  }, [])

  const logout = useCallback(() => setToken(null), [setToken])

  return { getToken, setToken, logout }
}
