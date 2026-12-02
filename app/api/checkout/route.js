import { getSupabase, hasSupabaseConfig } from '../../lib/supabase'
import { findPayablePlan } from '../../lib/plans'

export const dynamic = 'force-dynamic'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function generateOrderNo() {
  const now = new Date()
  const y = now.getFullYear()
  const m = String(now.getMonth() + 1).padStart(2, '0')
  const d = String(now.getDate()).padStart(2, '0')
  const rand = Math.random().toString(36).slice(2, 6).toUpperCase()
  return `TEST-WP-${y}${m}${d}-${rand}`
}

function isMissingTableError(error) {
  if (!error) return false
  const msg = String(error.message || '')
  return (
    error.code === 'PGRST205' ||
    error.code === '42P01' ||
    msg.includes('xhs_orders') ||
    msg.includes('schema cache')
  )
}

function buildFallbackHint(error) {
  if (!hasSupabaseConfig()) {
    return '当前未配置 Supabase 环境变量，已自动降级为本机沙盒回执；配置 SUPABASE_URL 与 SUPABASE_KEY 并运行 supabase_orders.sql 后即可持久化入库。'
  }
  if (isMissingTableError(error)) {
    return 'Supabase 中尚未创建 xhs_orders 表，已自动降级为本机测试订单回执。在 Supabase SQL Editor 运行项目根目录的 supabase_orders.sql 即可启用云端订单记录。'
  }
  return '云端订单库暂时不可用，已自动降级为本机沙盒测试订单回执，流程不受影响。'
}

export async function GET() {
  if (!hasSupabaseConfig()) {
    return Response.json({
      ok: true,
      orders: [],
      storage: 'local-fallback',
      needsTable: true,
      hint: buildFallbackHint(null),
    })
  }

  try {
    const { data, error } = await getSupabase()
      .from('xhs_orders')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(20)

    if (error) {
      console.warn('xhs_orders read fallback:', error.code, error.message)
      return Response.json({
        ok: true,
        orders: [],
        storage: 'local-fallback',
        needsTable: isMissingTableError(error),
        hint: buildFallbackHint(error),
      })
    }

    return Response.json({
      ok: true,
      orders: data || [],
      storage: 'supabase',
      needsTable: false,
    })
  } catch (err) {
    console.warn('xhs_orders read exception:', err?.message)
    return Response.json({
      ok: true,
      orders: [],
      storage: 'local-fallback',
      needsTable: true,
      hint: buildFallbackHint(err),
    })
  }
}

export async function POST(request) {
  const body = await request.json().catch(() => null)
  const plan = findPayablePlan(body?.planId)
  const email = typeof body?.email === 'string' ? body.email.trim() : ''
  const channel =
    typeof body?.channel === 'string' && body.channel.trim()
      ? body.channel.trim().slice(0, 60)
      : 'waffo_pancake_sandbox'

  if (!EMAIL_RE.test(email) || email.length > 120) {
    return Response.json(
      { ok: false, error: '请填写有效的测试邮箱（例如 demo@example.com）' },
      { status: 400 }
    )
  }

  const nowIso = new Date().toISOString()
  const orderDraft = {
    order_no: generateOrderNo(),
    plan_id: plan.id,
    plan_name: plan.name,
    amount_cents: plan.amountCents,
    currency: plan.currency,
    customer_email: email,
    payment_channel: channel,
    status: 'pending',
    fail_reason: '',
    is_test: true,
    created_at: nowIso,
    paid_at: null,
  }

  if (!hasSupabaseConfig()) {
    return Response.json({
      ok: true,
      order: orderDraft,
      storage: 'local-fallback',
      needsTable: true,
      hint: buildFallbackHint(null),
    })
  }

  try {
    const { data, error } = await getSupabase()
      .from('xhs_orders')
      .insert({
        order_no: orderDraft.order_no,
        plan_id: orderDraft.plan_id,
        plan_name: orderDraft.plan_name,
        amount_cents: orderDraft.amount_cents,
        currency: orderDraft.currency,
        customer_email: orderDraft.customer_email,
        payment_channel: orderDraft.payment_channel,
        status: 'pending',
        fail_reason: '',
        is_test: true,
      })
      .select('*')
      .single()

    if (error) {
      console.warn('xhs_orders insert fallback:', error.code, error.message)
      return Response.json({
        ok: true,
        order: orderDraft,
        storage: 'local-fallback',
        needsTable: isMissingTableError(error),
        hint: buildFallbackHint(error),
      })
    }

    return Response.json({
      ok: true,
      order: data,
      storage: 'supabase',
      needsTable: false,
    })
  } catch (err) {
    console.warn('xhs_orders insert exception:', err?.message)
    return Response.json({
      ok: true,
      order: orderDraft,
      storage: 'local-fallback',
      needsTable: true,
      hint: buildFallbackHint(err),
    })
  }
}

export async function PATCH(request) {
  const body = await request.json().catch(() => null)
  const orderNo = typeof body?.orderNo === 'string' ? body.orderNo.trim() : ''
  const outcome = body?.outcome === 'paid' ? 'paid' : body?.outcome === 'failed' ? 'failed' : ''

  if (!orderNo || !outcome) {
    return Response.json({ ok: false, error: '缺少订单号或模拟结果' }, { status: 400 })
  }

  const paidAt = outcome === 'paid' ? new Date().toISOString() : null
  const failReason =
    outcome === 'failed'
      ? (typeof body?.failReason === 'string' && body.failReason.trim()) ||
        '沙盒测试模拟拒付：卡片余额不足或 3DS 验证未通过（payment.failed）'
      : ''

  const fallbackPlan = findPayablePlan(body?.planId)
  const fallbackOrder = {
    order_no: orderNo,
    plan_id: fallbackPlan.id,
    plan_name: fallbackPlan.name,
    amount_cents: fallbackPlan.amountCents,
    currency: fallbackPlan.currency,
    customer_email: typeof body?.email === 'string' && body.email ? body.email : 'demo@example.com',
    payment_channel: body?.channel || 'waffo_pancake_sandbox',
    status: outcome,
    fail_reason: failReason,
    is_test: true,
    created_at: body?.createdAt || new Date().toISOString(),
    paid_at: paidAt,
  }

  if (!hasSupabaseConfig()) {
    return Response.json({
      ok: true,
      order: fallbackOrder,
      storage: 'local-fallback',
      needsTable: true,
      hint: buildFallbackHint(null),
    })
  }

  try {
    const { data, error } = await getSupabase()
      .from('xhs_orders')
      .update({
        status: outcome,
        paid_at: paidAt,
        fail_reason: failReason,
      })
      .eq('order_no', orderNo)
      .select('*')
      .single()

    if (error || !data) {
      console.warn('xhs_orders update fallback:', error?.code, error?.message)
      return Response.json({
        ok: true,
        order: fallbackOrder,
        storage: 'local-fallback',
        needsTable: isMissingTableError(error),
        hint: buildFallbackHint(error),
      })
    }

    return Response.json({
      ok: true,
      order: data,
      storage: 'supabase',
      needsTable: false,
    })
  } catch (err) {
    console.warn('xhs_orders update exception:', err?.message)
    return Response.json({
      ok: true,
      order: fallbackOrder,
      storage: 'local-fallback',
      needsTable: true,
      hint: buildFallbackHint(err),
    })
  }
}
