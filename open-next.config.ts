// Cloudflare 测试部署用（npm run cf:deploy），Netlify 部署不读这个文件
import { defineCloudflareConfig } from '@opennextjs/cloudflare/config'
import staticAssetsIncrementalCache from '@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache'

// 首页和历史页都是打包时就生成好的静态页，直接从静态资源返回，不用每次在 Worker 里渲染（免费版每次请求只有 10ms CPU）
export default defineCloudflareConfig({
  incrementalCache: staticAssetsIncrementalCache,
  enableCacheInterception: true,
})
