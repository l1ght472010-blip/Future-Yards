"use client"
import React, { useState } from 'react'
import { useRouter } from 'next/navigation'
import useAuth from '../../hooks/useAuth'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const router = useRouter()
  const { setToken } = useAuth()

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError(null)
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      })
      const data = await res.json()
      if (!res.ok) {
        setError(data.error || 'Login failed')
        return
      }
      if (data.token) {
        setToken(data.token)
      }
      router.push('/dashboard')
    } catch (e) {
      setError('Network error')
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#fffaf0] p-6">
      <form onSubmit={handleSubmit} className="w-full max-w-md border-2 border-black p-6 shadow-lg bg-white">
        <h2 className="text-2xl font-bold mb-4">Вход</h2>
        {error && <div className="text-red-600 mb-2">{error}</div>}
        <label className="block mb-2">
          <div className="text-sm mb-1">Email</div>
          <input value={email} onChange={(e) => setEmail(e.target.value)} className="w-full border-2 border-black p-2" />
        </label>
        <label className="block mb-4">
          <div className="text-sm mb-1">Password</div>
          <input value={password} onChange={(e) => setPassword(e.target.value)} type="password" className="w-full border-2 border-black p-2" />
        </label>
        <button type="submit" className="w-full border-2 border-black bg-[#bfffe0] py-2 font-semibold">Sign in</button>
      </form>
    </div>
  )
}
