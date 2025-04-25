import { NextResponse } from 'next/server'
import { redis } from '@/lib/redis'

export async function POST(request) {
  const { uuid } = await request.json()
  if (!uuid) {
    return NextResponse.json({ error: 'uuid required' }, { status: 400 })
  }

  // Добавляем в конец списка
  await redis.rpush('queue', uuid)

  // Читаем текущее состояние всей очереди
  const list = await redis.lrange('queue', 0, -1)
  const position = list.indexOf(uuid) + 1

  return NextResponse.json({ position })
}
