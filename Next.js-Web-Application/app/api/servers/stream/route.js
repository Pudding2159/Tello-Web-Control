
import { redis } from '@/lib/redis'

export const runtime = 'nodejs'               
export const dynamic = 'force-dynamic'        


export async function GET(request) {
  
  const encoder = new TextEncoder()

  const stream = new ReadableStream({
    start(controller) {
      let stopped = false

      request.signal.addEventListener('abort', () => {
        stopped = true
        controller.close()
      })

      async function tick() {
        if (stopped) return

        try {
          const ids = await redis.smembers('available_servers')
          const arr = []

          for (const id of ids) {
            const md = await redis.hgetall(`server:${id}`) || {}
            if (!md.url) {
              await redis.srem('available_servers', id)
              continue
            }
            const qlen = await redis.llen(`queue:${id}`)
            arr.push({ serverId: id, url: md.url, queueLength: qlen })
          }

          controller.enqueue(encoder.encode(`data: ${JSON.stringify(arr)}\n\n`))
        } catch (err) {
          console.error('SSE tick error', err)
        }

        setTimeout(tick, 2000)
      }

      tick()
    }
  })

  return new Response(stream, {
    headers: {
      'Content-Type':        'text/event-stream',
      'Cache-Control':       'no-cache, no-transform',
      Connection:            'keep-alive',
      'Transfer-Encoding':   'chunked',
    },
  })
}
