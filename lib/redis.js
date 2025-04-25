// lib/redis.js
import { Redis } from '@upstash/redis'

if (!process.env.UPSTASH_REDIS_REST_URL || !process.env.UPSTASH_REDIS_REST_TOKEN) {
  throw new Error('Не заданы UPSTASH_REDIS_REST_URL или UPSTASH_REDIS_REST_TOKEN')
}

// Экспортим один и тот же инстанс на весь проект
export const redis = new Redis({
  url: process.env.UPSTASH_REDIS_REST_URL,
  token: process.env.UPSTASH_REDIS_REST_TOKEN,
})
