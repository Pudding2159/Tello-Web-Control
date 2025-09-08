// app/api/queue/status/route.js
import { NextResponse } from 'next/server'
import { redis } from '@/lib/redis'

export async function GET(req) {
  const { uuid, serverId } = Object.fromEntries(req.nextUrl.searchParams)
  if (!uuid || !serverId) {
    return NextResponse.json({ error: 'uuid & serverId required' }, { status: 400 })
  }

  const list = await redis.lrange(`queue:${serverId}`, 0, -1)
  const idx = list.indexOf(uuid)
  if (idx === -1) return NextResponse.json({ status: 'idle', position: null })

  return NextResponse.json({
    status: idx === 0 ? 'active' : 'waiting',
    position: idx + 1
  })
}
