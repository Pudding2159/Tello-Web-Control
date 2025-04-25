// app/api/queue/join/route.js
import { NextResponse } from 'next/server'
import { redis } from '@/lib/redis'

export async function POST(req) {
  const { uuid, serverId } = await req.json()
  if (!uuid || !serverId) {
    return NextResponse.json({ error: 'uuid & serverId required' }, { status: 400 })
  }

  // 1) Удаляем старые
  await redis.lrem(`queue:${serverId}`, 0, uuid)
  // 2) Вставляем в конец
  await redis.rpush(`queue:${serverId}`, uuid)

  // 3) Считаем позицию
  const list = await redis.lrange(`queue:${serverId}`, 0, -1)
  const position = list.indexOf(uuid) + 1

  return NextResponse.json({ position })
}
