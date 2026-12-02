import { FREE_DAILY_LIMIT } from './plans'

const MEMBERSHIP_KEY = 'xhs_writer_membership_v1'
const USAGE_KEY = 'xhs_writer_usage_v1'
const LOCAL_ORDERS_KEY = 'xhs_writer_sandbox_orders_v1'

function todayKey() {
  const now = new Date()
  const y = now.getFullYear()
  const m = String(now.getMonth() + 1).padStart(2, '0')
  const d = String(now.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

export function getMembership() {
  if (typeof window === 'undefined') {
    return { tier: 'free', planName: '免费体验版', credits: 0, orderNo: null, isTest: true }
  }
  try {
    const raw = window.localStorage.getItem(MEMBERSHIP_KEY)
    if (!raw) return { tier: 'free', planName: '免费体验版', credits: 0, orderNo: null, isTest: true }
    const parsed = JSON.parse(raw)
    return {
      tier: parsed.tier || 'free',
      planName: parsed.planName || '免费体验版',
      credits: Number(parsed.credits) || 0,
      orderNo: parsed.orderNo || null,
      activatedAt: parsed.activatedAt || null,
      isTest: parsed.isTest !== false,
    }
  } catch {
    return { tier: 'free', planName: '免费体验版', credits: 0, orderNo: null, isTest: true }
  }
}

export function activateMembershipFromOrder(order) {
  if (typeof window === 'undefined' || !order) return getMembership()
  const current = getMembership()
  let next
  if (order.plan_id === 'credits-30') {
    next = {
      tier: current.tier === 'pro' ? 'pro' : 'credits',
      planName: current.tier === 'pro' ? current.planName : '创作点数包',
      credits: current.credits + 30,
      orderNo: order.order_no,
      activatedAt: order.paid_at || new Date().toISOString(),
      isTest: true,
    }
  } else {
    next = {
      tier: 'pro',
      planName: order.plan_name || 'Pro 会员',
      credits: current.credits,
      orderNo: order.order_no,
      activatedAt: order.paid_at || new Date().toISOString(),
      isTest: true,
    }
  }
  try {
    window.localStorage.setItem(MEMBERSHIP_KEY, JSON.stringify(next))
  } catch {}
  return next
}

export function resetMembership() {
  if (typeof window === 'undefined') return
  try {
    window.localStorage.removeItem(MEMBERSHIP_KEY)
  } catch {}
}

export function getTodayUsage() {
  if (typeof window === 'undefined') return 0
  try {
    const raw = window.localStorage.getItem(USAGE_KEY)
    if (!raw) return 0
    const parsed = JSON.parse(raw)
    return parsed.date === todayKey() ? Number(parsed.count) || 0 : 0
  } catch {
    return 0
  }
}

export function recordGenerationUse() {
  if (typeof window === 'undefined') return { usedToday: 0, membership: getMembership() }
  const membership = getMembership()
  const today = todayKey()
  const usedToday = getTodayUsage() + 1

  try {
    window.localStorage.setItem(USAGE_KEY, JSON.stringify({ date: today, count: usedToday }))
  } catch {}

  if (membership.tier === 'credits' && usedToday > FREE_DAILY_LIMIT && membership.credits > 0) {
    const nextMembership = { ...membership, credits: Math.max(0, membership.credits - 1) }
    try {
      window.localStorage.setItem(MEMBERSHIP_KEY, JSON.stringify(nextMembership))
    } catch {}
    return { usedToday, membership: nextMembership }
  }

  return { usedToday, membership }
}

export function getLocalOrders() {
  if (typeof window === 'undefined') return []
  try {
    const raw = window.localStorage.getItem(LOCAL_ORDERS_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

export function upsertLocalOrder(order) {
  if (typeof window === 'undefined' || !order?.order_no) return []
  const list = getLocalOrders().filter(item => item.order_no !== order.order_no)
  const next = [order, ...list].slice(0, 20)
  try {
    window.localStorage.setItem(LOCAL_ORDERS_KEY, JSON.stringify(next))
  } catch {}
  return next
}
