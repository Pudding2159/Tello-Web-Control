// app/api/servers/route.js
import { NextResponse } from 'next/server'
import { redis } from '@/lib/redis'

export async function GET() {
  const serverIds = await redis.smembers('available_servers')
  const servers = await Promise.all(serverIds.map(async id => {
    const md = await redis.hgetall(`server:${id}`)
    const len = await redis.llen(`queue:${id}`)
    return {
      serverId: id,
      url: md.url || null,
      queueLength: len
    }
  }))
  return NextResponse.json(servers)
}
