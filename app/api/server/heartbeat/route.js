// app/api/server/heartbeat/route.js
import { NextResponse } from 'next/server'
import { redis } from '@/lib/redis'

export async function POST(request) {
  const { serverId } = await request.json()
  if (!serverId) {
    return NextResponse.json({ error: 'serverId required' }, { status: 400 })
  }
  // Только обновляем timestamp, не трогаем очередь
  await redis.hset(`server:${serverId}`, { registeredAt: Date.now() })
  return NextResponse.json({ success: true })
}
