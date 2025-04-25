// app/api/queue/next/route.js
import { NextResponse } from 'next/server'
import { redis } from '@/lib/redis'

export async function POST(req) {
  const { serverId } = await req.json()
  if (!serverId) {
    return NextResponse.json({ error: 'serverId required' }, { status: 400 })
  }
  const next = await redis.lpop(`queue:${serverId}`)
  return NextResponse.json({ next })
}
