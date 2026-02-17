import { NextResponse } from 'next/server'
import { findUserByEmail, verifyPassword, signToken } from '../../../../lib/auth'

export async function POST(req: Request) {
  try {
    const { email, password } = await req.json()
    if (!email || !password) return NextResponse.json({ error: 'Invalid' }, { status: 400 })

    const user = await findUserByEmail(email)
    if (!user) return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 })

    const ok = await verifyPassword(password, user.password)
    if (!ok) return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 })

    const token = signToken({ sub: user.id, email: user.email })
    return NextResponse.json({ token, user: { id: user.id, email: user.email } })
  } catch (e) {
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}
