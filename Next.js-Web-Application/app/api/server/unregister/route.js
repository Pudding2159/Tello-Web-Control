// app/api/server/unregister/route.js
import { NextResponse } from 'next/server'
import { redis } from '@/lib/redis'

export async function POST(req) {
  const { serverId } = await req.json()
  if (!serverId) return NextResponse.json({ error: 'serverId required' }, { status: 400 })

  await redis.srem('available_servers', serverId)
  await redis.del(`server:${serverId}`)
  await redis.del(`queue:${serverId}`)
  return NextResponse.json({ success: true })
}
