'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { IconChevron, IconHistory } from './Icons'
import { findStyle } from '../lib/presets'
import { parseNote } from '../lib/note'
import { formatTime } from '../lib/time'

const SHOW = 3

// 首页底部的「最近创作」：直接读数据库里最新的几篇，点开跳到历史记录页对应那条
export default function RecentNotes({ refreshKey }) {
  const [records, setRecords] = useState([])
  const [total, setTotal] = useState(0)

  useEffect(() => {
    let cancelled = false
    fetch(`/api/records?limit=${SHOW}`)
      .then(async res => {
        if (!res.ok || cancelled) return
        const data = await res.json()
        if (cancelled) return
        setRecords(data)
        setTotal(Number(res.headers.get('X-Total-Count')) || data.length)
      })
      .catch(() => {})
    return () => {
      cancelled = true
    }
  }, [refreshKey])

  // 读取失败或还没有记录时不占位置，顶部导航里仍然能进历史记录
  if (!records.length) return null

  return (
    <section className="recent" aria-labelledby="recent-heading">
      <div className="recent-head">
        <h2 id="recent-heading">
          <IconHistory size={17} />
          最近创作
        </h2>
        <Link href="/history" className="recent-all">
          查看全部 {total} 篇
          <IconChevron size={15} />
        </Link>
      </div>
      <div className="recent-list">
        {records.map(record => {
          const styleMeta = findStyle(record.style)
          return (
            <Link key={record.id} href={`/history?id=${record.id}`} className="recent-card">
              <span className="history-style" style={{ background: styleMeta.tint }} aria-hidden="true">
                {styleMeta.emoji}
              </span>
              <span className="recent-info">
                <span className="recent-title">{parseNote(record.result).title || record.topic}</span>
                <span className="history-meta">
                  <span className="history-style-tag">{record.style || styleMeta.name}</span>
                  <span>{formatTime(record.created_at)}</span>
                </span>
              </span>
            </Link>
          )
        })}
      </div>
    </section>
  )
}
