// app/api/server/register/route.js
import { NextResponse } from 'next/server'
import { redis } from '@/lib/redis'

export async function POST(request) {
  const { serverId, url } = await request.json()
  if (!serverId || !url) {
    return NextResponse.json(
      { error: 'serverId & url required' },
      { status: 400 }
    )
  }

  // Стираем старую очередь при (первичном) старте
  await redis.del(`queue:${serverId}`)

  // Обновляем/создаём запись о сервере
  await redis.hset(`server:${serverId}`, {
    url,
    registeredAt: Date.now()
  })
  await redis.sadd('available_servers', serverId)

  return NextResponse.json({ success: true })
}
