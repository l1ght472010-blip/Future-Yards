import { NextResponse } from 'next/server'
import { createUser, findUserByEmail } from '../../../../lib/auth'

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const { email, password } = body
    if (!email || !password || password.length < 6) {
      return NextResponse.json({ error: 'Invalid input' }, { status: 400 })
    }

    const existing = await findUserByEmail(email)
    if (existing) return NextResponse.json({ error: 'User exists' }, { status: 409 })

    const user = await createUser(email, password)
    // Don't leak password hash
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { password: _p, ...safe } = user as any
    return NextResponse.json({ user: safe }, { status: 201 })
  } catch (e) {
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}
