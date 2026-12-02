// OpenNext 打包时会把 .env.development.local（本地开发用的密钥）也写进 Worker。
// 线上只用 production 那一组，这里把 development / test 清空再上传；线上密钥用 wrangler secret 单独存
import { readFileSync, writeFileSync } from 'node:fs'

const file = '.open-next/cloudflare/next-env.mjs'
const out = readFileSync(file, 'utf8').replace(/^export const (development|test) = .*$/gm, 'export const $1 = {};')
writeFileSync(file, out)
console.log('已清空打包结果里的本地开发密钥')
