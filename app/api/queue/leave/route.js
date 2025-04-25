// app/api/queue/leave/route.js
import { NextResponse } from 'next/server'
import { redis } from '@/lib/redis'

export async function POST(req) {
  const { uuid, serverId } = await req.json()
  if (!uuid || !serverId) {
    return NextResponse.json({ error: 'uuid & serverId required' }, { status: 400 })
  }
  await redis.lrem(`queue:${serverId}`, 0, uuid)
  return NextResponse.json({ success: true })
}
