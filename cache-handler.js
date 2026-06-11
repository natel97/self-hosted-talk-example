// Redis-backed Next.js cache handler for multi-pod deployments.
// Replaces the default per-pod in-memory+disk cache so all replicas share one cache
// and revalidatePath/revalidateTag work fleet-wide.
//
// Tag invalidation strategy: instead of deleting cache keys on revalidation (which requires
// a reverse tag→keys index), we store an invalidation timestamp per tag. get() checks whether
// any of the entry's tags were invalidated after the entry was written, treating those entries
// as cache misses. This is O(tags) per read, O(1) per invalidation.

const { Redis } = require("ioredis");

let redis;
function getRedis() {
  if (!redis) {
    redis = new Redis(process.env.REDIS_URL || "redis://localhost:6379", {
      lazyConnect: true,
      maxRetriesPerRequest: 1,
    });
  }
  return redis;
}

const CACHE = "next:cache:";
const TAG = "next:tag:";

module.exports = class CacheHandler {
  constructor(_options) {}

  async get(key) {
    try {
      const client = getRedis();
      const raw = await client.get(CACHE + key);
      if (!raw) return null;

      const entry = JSON.parse(raw);

      if (entry.tags?.length) {
        const pipeline = client.pipeline();
        for (const tag of entry.tags) pipeline.get(TAG + tag);
        const results = await pipeline.exec();
        for (const [, invalidatedAt] of results) {
          if (invalidatedAt && Number(invalidatedAt) > entry.lastModified) {
            return null;
          }
        }
      }

      return entry;
    } catch (e) {
      console.error("[cache-handler] get error", e?.message);
      return null;
    }
  }

  async set(key, data, ctx) {
    try {
      const client = getRedis();
      const entry = JSON.stringify({
        value: data,
        lastModified: Date.now(),
        tags: ctx.tags ?? [],
      });

      if (ctx.revalidate && typeof ctx.revalidate === "number") {
        await client.setex(CACHE + key, ctx.revalidate, entry);
      } else {
        await client.set(CACHE + key, entry);
      }
    } catch (e) {
      console.error("[cache-handler] set error", e?.message);
    }
  }

  async revalidateTag(tags) {
    try {
      const client = getRedis();
      const tagList = Array.isArray(tags) ? tags : [tags];
      const now = Date.now();
      const pipeline = client.pipeline();
      for (const tag of tagList) pipeline.set(TAG + tag, now);
      await pipeline.exec();
    } catch (e) {
      console.error("[cache-handler] revalidateTag error", e?.message);
    }
  }
};
