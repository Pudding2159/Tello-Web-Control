import { NextResponse } from 'next/server'
import { redis } from '@/lib/redis'

export async function POST(request) {
  const { uuid } = await request.json()
  if (!uuid) {
    return NextResponse.json({ error: 'uuid required' }, { status: 400 })
  }

  // Удаляем все вхождения из очереди
  await redis.lrem('queue', 0, uuid)
  return NextResponse.json({ success: true })
}
