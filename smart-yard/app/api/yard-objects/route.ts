import { NextResponse } from 'next/server'
import { prisma } from '../../../../lib/prisma'

export async function GET() {
  try {
    const objs = await prisma.yardObject.findMany({ orderBy: { id: 'asc' } })
    return NextResponse.json({ data: objs })
  } catch (e) {
    return NextResponse.json({ error: 'Failed' }, { status: 500 })
  }
}
