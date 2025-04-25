// app/api/servers/stream/route.js

import { redis } from '@/lib/redis'

export async function GET(request) {
  const encoder = new TextEncoder()

  const stream = new ReadableStream({
    start(controller) {
      let stopped = false

      // Если клиент закрыл соединение — помечаем флаг
      request.signal.addEventListener('abort', () => {
        stopped = true
        controller.close()
      })

      // Функция-«тик», шлёт данные и планирует себя заново
      async function tick() {
        if (stopped) return

        try {
          const ids = await redis.smembers('available_servers')
          const arr = []

          for (const id of ids) {
            const md = await redis.hgetall(`server:${id}`) || {}
            if (!md.url) {
              // если нет URL — чистим лишний id и пропускаем
              await redis.srem('available_servers', id)
              continue
            }
            const qlen = await redis.llen(`queue:${id}`)
            arr.push({ serverId: id, url: md.url, queueLength: qlen })
          }

          // Отправляем клиенту одно событие SSE
          controller.enqueue(encoder.encode(`data: ${JSON.stringify(arr)}\n\n`))
        } catch (err) {
          // Лог ошибки, но не закрываем стрим
          console.error('SSE tick error', err)
        }

        // Запланировать следующий тик через 2 сек
        setTimeout(tick, 2000)
      }

      // Запускаем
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
