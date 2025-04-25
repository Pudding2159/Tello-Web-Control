import { NextResponse } from 'next/server'
import { redis } from '@/lib/redis'

export async function GET(request) {
  const uuid = request.nextUrl.searchParams.get('uuid')
  if (!uuid) {
    return NextResponse.json({ error: 'uuid required' }, { status: 400 })
  }

  const list = await redis.lrange('queue', 0, -1)
  const idx = list.indexOf(uuid)

  if (idx === -1) {
    return NextResponse.json({ status: 'idle', position: null })
  }
  const status = idx === 0 ? 'active' : 'waiting'
  return NextResponse.json({ status, position: idx + 1 })
}
