'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { findStyle } from '../lib/presets'
import { parseNote, countChars } from '../lib/note'
import { formatTime } from '../lib/time'
import { IconCopy, IconCheck, IconSparkles, IconTrash, IconChevron } from '../components/Icons'
import Footer from '../components/Footer'

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    const textarea = document.createElement('textarea')
    textarea.value = text
    textarea.setAttribute('readonly', '')
    textarea.style.cssText = 'position:fixed;top:0;left:0;opacity:0'
    document.body.appendChild(textarea)
    textarea.select()
    let ok = false
    try { ok = document.execCommand('copy') } catch {}
    textarea.remove()
    return ok
  }
}

export default function History() {
  const [records, setRecords] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [expanded, setExpanded] = useState(null)
  const [focusId, setFocusId] = useState(null)
  const [deleting, setDeleting] = useState(null)
  const [copied, setCopied] = useState('')
  const [toast, setToast] = useState(null)
  const toastTimer = useRef()
  const copyTimer = useRef()

  useEffect(() => () => { clearTimeout(toastTimer.current); clearTimeout(copyTimer.current) }, [])

  function showToast(text, { icon = '✓', tone = 'ok' } = {}) {
    clearTimeout(toastTimer.current)
    setToast({ id: Date.now(), text, icon, tone })
    toastTimer.current = setTimeout(() => setToast(null), 2200)
  }

  const load = useCallback(async () => {
    try {
      const res = await fetch('/api/records')
      if (!res.ok) throw new Error()
      const data = await res.json()
      setRecords(data)
      // 从首页「最近创作」或「已存入历史记录」点进来时带着 ?id=，直接展开那一条
      const id = new URLSearchParams(window.location.search).get('id')
      const target = id && data.find(r => String(r.id) === id)
      if (target) {
        setExpanded(target.id)
        setFocusId(target.id)
      }
    } catch {
      setError('加载历史记录失败，请刷新页面重试')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => { load() }, [load])

  useEffect(() => {
    if (focusId == null) return
    document.getElementById(`note-${focusId}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [focusId])

  async function handleDelete(id) {
    if (deleting !== id) {
      setDeleting(id)
      return
    }
    try {
      const res = await fetch(`/api/records?id=${id}`, { method: 'DELETE' })
      if (!res.ok) throw new Error()
      setRecords(prev => prev.filter(r => r.id !== id))
      if (expanded === id) setExpanded(null)
      showToast('已删除')
    } catch {
      showToast('删除失败', { icon: '!', tone: 'error' })
    }
    setDeleting(null)
  }

  async function handleCopy(text, id) {
    const ok = await copyText(text)
    if (ok) {
      setCopied(id)
      clearTimeout(copyTimer.current)
      copyTimer.current = setTimeout(() => setCopied(''), 1600)
      showToast('已复制，去小红书粘贴吧')
    } else {
      showToast('复制失败', { icon: '!', tone: 'error' })
    }
  }

  return (
    <>
      <main className="history-page">
        <header className="history-header reveal">
          <h1>📋 历史记录</h1>
          <p>{loading ? '加载中…' : error ? '' : `共 ${records.length} 条生成记录`}</p>
        </header>

        {error && (
          <div className="error-banner" role="alert" style={{ maxWidth: 480, margin: '0 auto' }}>
            <span>{error}</span>
          </div>
        )}

        {!loading && !error && records.length === 0 && (
          <div className="history-empty reveal" style={{ '--d': '80ms' }}>
            <div className="history-empty-icon" aria-hidden="true">📝</div>
            <p>还没有生成记录，去创作第一篇吧</p>
            <Link href="/" className="btn primary" style={{ display: 'inline-flex', width: 'auto', padding: '0 24px' }}>
              <IconSparkles size={17} />
              去创作
            </Link>
          </div>
        )}

        <div className="history-list">
          {records.map((record, index) => {
            const styleMeta = findStyle(record.style)
            const note = parseNote(record.result)
            const isExpanded = expanded === record.id
            const isDeleting = deleting === record.id

            return (
              <article
                key={record.id}
                id={`note-${record.id}`}
                className={`history-card reveal${isExpanded ? ' expanded' : ''}${focusId === record.id ? ' focused' : ''}`}
                style={{ '--d': `${Math.min(index, 8) * 60}ms` }}
              >
                <div
                  className="history-card-head"
                  onClick={() => { setExpanded(isExpanded ? null : record.id); setDeleting(null) }}
                >
                  <span className="history-style" style={{ background: styleMeta.tint }}>
                    {styleMeta.emoji}
                  </span>
                  <div className="history-info">
                    <div className="history-topic">{record.topic}</div>
                    <div className="history-meta">
                      <span className="history-style-tag">{record.style}</span>
                      <span>{formatTime(record.created_at)}</span>
                      <span>{countChars(note.body)} 字</span>
                    </div>
                  </div>
                  <span className="history-chevron" aria-hidden="true">
                    <IconChevron size={18} />
                  </span>
                </div>

                {isExpanded && (
                  <div className="history-body">
                    {record.content && (
                      <p className="history-input">
                        <strong>表达内容：</strong>{record.content}
                      </p>
                    )}
                    {record.other_req && (
                      <p className="history-input">
                        <strong>其他要求：</strong>{record.other_req}
                      </p>
                    )}
                    <div className="history-result">{record.result}</div>
                    <div className="history-actions">
                      <button
                        type="button"
                        className="btn"
                        onClick={() => handleCopy(
                          [note.title, note.body, note.tags.join(' ')].filter(Boolean).join('\n\n'),
                          record.id
                        )}
                      >
                        {copied === record.id ? <IconCheck size={15} strokeWidth={2.6} /> : <IconCopy size={15} />}
                        {copied === record.id ? '已复制' : '复制全文'}
                      </button>
                      <button
                        type="button"
                        className={`btn${isDeleting ? ' danger-btn' : ''}`}
                        onClick={e => { e.stopPropagation(); handleDelete(record.id) }}
                      >
                        <IconTrash size={15} />
                        {isDeleting ? '确认删除？' : '删除'}
                      </button>
                    </div>
                  </div>
                )}
              </article>
            )
          })}
        </div>
        <Footer />
      </main>

      <div className="toast-layer" aria-live="polite">
        {toast && (
          <div className={`toast ${toast.tone}`} key={toast.id}>
            <span className="toast-icon" aria-hidden="true">{toast.icon}</span>
            {toast.text}
          </div>
        )}
      </div>
    </>
  )
}
