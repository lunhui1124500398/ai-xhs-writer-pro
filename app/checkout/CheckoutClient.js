'use client'

import { useEffect, useMemo, useState } from 'react'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import {
  IconAlert,
  IconArrowRight,
  IconCheck,
  IconCreditCard,
  IconCrown,
  IconRefresh,
  IconShield,
  IconSparkles,
  IconXCircle,
} from '../components/Icons'
import { ALL_PAYABLE_PLANS, findPayablePlan, formatYuan } from '../lib/plans'
import {
  activateMembershipFromOrder,
  getLocalOrders,
  getMembership,
  resetMembership,
  upsertLocalOrder,
} from '../lib/membership'
import { formatTime } from '../lib/time'

const CHANNELS = [
  {
    id: 'waffo_pancake_sandbox_card',
    label: 'Waffo Pancake 沙盒信用卡',
    desc: '测试卡 4242 •••• 4242 · MoR 全球收款模拟',
  },
  {
    id: 'waffo_pancake_sandbox_wallet',
    label: 'Apple Pay / 微信测试通道',
    desc: '模拟 Waffo 托管收银台快捷钱包回调',
  },
]

const STATUS_BADGE = {
  pending: { text: '待支付 (pending)', cls: 'st-pending' },
  paid: { text: '已支付 (paid · 测试)', cls: 'st-paid' },
  failed: { text: '支付失败 (failed)', cls: 'st-failed' },
}

export default function CheckoutClient() {
  const searchParams = useSearchParams()
  const initialPlan = useMemo(
    () => findPayablePlan(searchParams.get('plan')),
    [searchParams]
  )

  const [planId, setPlanId] = useState(initialPlan.id)
  const [email, setEmail] = useState('')
  const [channel, setChannel] = useState(CHANNELS[0].id)
  const [activeOrder, setActiveOrder] = useState(null)
  const [orders, setOrders] = useState([])
  const [storageMode, setStorageMode] = useState('checking')
  const [storageHint, setStorageHint] = useState('')
  const [membership, setMembership] = useState({ tier: 'free', planName: '免费体验版', credits: 0 })
  const [submitting, setSubmitting] = useState(false)
  const [processingOutcome, setProcessingOutcome] = useState('')
  const [error, setError] = useState('')

  const selectedPlan = useMemo(() => findPayablePlan(planId), [planId])

  useEffect(() => {
    setPlanId(initialPlan.id)
  }, [initialPlan.id])

  useEffect(() => {
    setMembership(getMembership())
    loadOrders()
  }, [])

  async function loadOrders() {
    const localList = getLocalOrders()
    try {
      const res = await fetch('/api/checkout')
      const data = await res.json()
      if (data?.ok) {
        setStorageMode(data.storage || 'local-fallback')
        setStorageHint(data.hint || '')
        const mergedMap = new Map()
        for (const item of data.orders || []) mergedMap.set(item.order_no, item)
        for (const item of localList) {
          if (!mergedMap.has(item.order_no)) mergedMap.set(item.order_no, item)
        }
        const merged = Array.from(mergedMap.values()).sort(
          (a, b) => new Date(b.created_at) - new Date(a.created_at)
        )
        setOrders(merged.slice(0, 20))
        return
      }
    } catch {}
    setStorageMode('local-fallback')
    setOrders(localList)
  }

  async function handleCreateOrder(e) {
    e.preventDefault()
    setError('')
    const trimmed = email.trim()
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setError('请先填写一个测试邮箱，或点右侧「填入示例邮箱」一键填充')
      return
    }

    setSubmitting(true)
    try {
      const res = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ planId: selectedPlan.id, email: trimmed, channel }),
      })
      const data = await res.json()
      if (!res.ok || !data?.ok) {
        setError(data?.error || '创建测试订单失败，请重试')
        return
      }
      setStorageMode(data.storage || 'local-fallback')
      if (data.hint) setStorageHint(data.hint)
      setActiveOrder(data.order)
      upsertLocalOrder(data.order)
      setOrders(prev => [data.order, ...prev.filter(o => o.order_no !== data.order.order_no)].slice(0, 20))
    } catch {
      setError('网络请求异常，请稍后重试')
    } finally {
      setSubmitting(false)
    }
  }

  async function handleSimulateOutcome(outcome) {
    if (!activeOrder || processingOutcome) return
    setError('')
    setProcessingOutcome(outcome)

    try {
      const res = await fetch('/api/checkout', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          orderNo: activeOrder.order_no,
          outcome,
          planId: activeOrder.plan_id,
          email: activeOrder.customer_email,
          channel: activeOrder.payment_channel,
          createdAt: activeOrder.created_at,
        }),
      })
      const data = await res.json()
      if (!res.ok || !data?.ok) {
        setError(data?.error || '更新测试订单状态失败')
        return
      }
      setStorageMode(data.storage || 'local-fallback')
      if (data.hint) setStorageHint(data.hint)
      setActiveOrder(data.order)
      upsertLocalOrder(data.order)
      setOrders(prev => [data.order, ...prev.filter(o => o.order_no !== data.order.order_no)].slice(0, 20))

      if (outcome === 'paid') {
        const nextMem = activateMembershipFromOrder(data.order)
        setMembership(nextMem)
      }
    } catch {
      setError('模拟回调异常，请重试')
    } finally {
      setProcessingOutcome('')
    }
  }

  function handleResetDemo() {
    resetMembership()
    setMembership(getMembership())
    setActiveOrder(null)
    setError('')
  }

  return (
    <>
      <header className="sub-hero reveal">
        <span className="pill-tag sandbox">
          <IconShield size={14} />
          沙盒测试模式 · 零真实扣款
        </span>
        <h1>Waffo Pancake 模拟收银台</h1>
        <p className="sub-lead">
          用于验证从「选套餐 → 创建 pending 测试订单 → 支付成功/失败回调 → 解锁 Pro 权益与订单入库」的完整闭环。
          请放心使用虚拟邮箱体验，不会产生任何真实扣费。
        </p>
      </header>

      <section className="checkout-status-strip card reveal" style={{ '--d': '60ms' }}>
        <div className="status-strip-left">
          <span className={`mem-dot${membership.tier !== 'free' ? ' active' : ''}`} />
          <div>
            <strong>
              当前权益状态：
              {membership.tier === 'pro'
                ? `${membership.planName}（测试模式已激活 · 无限次创作）`
                : membership.tier === 'credits'
                  ? `创作点数包已激活（剩余 ${membership.credits} 次）`
                  : '免费体验版（每日 5 次）'}
            </strong>
            <p>
              订单存储通道：
              {storageMode === 'supabase'
                ? 'Supabase 云端表 public.xhs_orders（已联通）'
                : storageMode === 'checking'
                  ? '正在检测数据库连接…'
                  : '本机测试沙盒回执（云端 xhs_orders 表未建时自动降级，流程不中断）'}
            </p>
          </div>
        </div>
        <div className="status-strip-actions">
          {membership.tier !== 'free' && (
            <button type="button" className="btn small-btn" onClick={handleResetDemo}>
              <IconRefresh size={14} />
              恢复免费状态
            </button>
          )}
          <Link href="/" className="btn primary small-btn">
            <IconSparkles size={14} />
            去首页创作
          </Link>
        </div>
      </section>

      {storageHint && storageMode === 'local-fallback' && (
        <div className="info-banner reveal" style={{ '--d': '90ms' }}>
          <IconAlert size={17} />
          <span>{storageHint}</span>
        </div>
      )}

      <div className="checkout-grid reveal" style={{ '--d': '120ms' }}>
        <form className="card checkout-card" onSubmit={handleCreateOrder}>
          <div className="card-head">
            <span className="card-icon" aria-hidden="true">
              💳
            </span>
            <div>
              <h2>第一步：确认测试套餐与收据邮箱</h2>
              <p>选择商品并提交，生成一笔 pending 状态的沙盒订单</p>
            </div>
          </div>

          <div className="field">
            <span className="label">
              <span className="step">1</span>
              选择套餐商品
            </span>
            <div className="checkout-plans">
              {ALL_PAYABLE_PLANS.map(plan => {
                const active = plan.id === planId
                return (
                  <label key={plan.id} className={`checkout-plan-item${active ? ' active' : ''}`}>
                    <input
                      type="radio"
                      name="planId"
                      value={plan.id}
                      checked={active}
                      onChange={() => {
                        setPlanId(plan.id)
                        setActiveOrder(null)
                      }}
                    />
                    <div className="cp-main">
                      <strong>
                        {plan.name}
                        <span className="cp-code">{plan.waffoProductId}</span>
                      </strong>
                      <small>{plan.subPrice}</small>
                    </div>
                    <div className="cp-price">
                      {plan.priceText}
                      <span>{plan.unit}</span>
                    </div>
                  </label>
                )
              })}
            </div>
          </div>

          <div className="field">
            <div className="label-row">
              <label htmlFor="checkout-email" className="label">
                <span className="step">2</span>
                测试接收邮箱
                <span className="required">*</span>
              </label>
              <button
                type="button"
                className="text-btn"
                onClick={() => setEmail('demo@example.com')}
              >
                填入示例邮箱
              </button>
            </div>
            <input
              id="checkout-email"
              type="email"
              className="control"
              placeholder="例如：demo@example.com（勿填隐私信息）"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="field">
            <span className="label">
              <span className="step">3</span>
              模拟支付渠道
            </span>
            <div className="channel-list">
              {CHANNELS.map(ch => (
                <label key={ch.id} className={`channel-item${channel === ch.id ? ' active' : ''}`}>
                  <input
                    type="radio"
                    name="channel"
                    value={ch.id}
                    checked={channel === ch.id}
                    onChange={() => setChannel(ch.id)}
                  />
                  <IconCreditCard size={18} />
                  <div>
                    <strong>{ch.label}</strong>
                    <small>{ch.desc}</small>
                  </div>
                </label>
              ))}
            </div>
          </div>

          {error && (
            <div className="error-banner" role="alert" style={{ marginBottom: 16 }}>
              <IconAlert size={18} />
              <span>{error}</span>
            </div>
          )}

          <button type="submit" className="generate" disabled={submitting}>
            <IconCrown size={18} />
            {submitting
              ? '正在创建测试订单…'
              : `创建测试订单（${selectedPlan.priceText} · 沙盒）`}
          </button>
          <p className="checkout-disclaimer">
            测试模式声明：点击提交仅创建沙盒测试单号，不连接银行扣款，也不采集任何真实银行卡信息。
          </p>
        </form>

        <section className="card checkout-card cashier-panel" aria-live="polite">
          <div className="card-head">
            <span className="card-icon" aria-hidden="true">
              🧾
            </span>
            <div>
              <h2>第二步：沙盒收银台与支付结果</h2>
              <p>模拟 Waffo Pancake 支付成功与失败两种 Webhook 分支</p>
            </div>
          </div>

          {!activeOrder ? (
            <div className="cashier-empty">
              <div className="cashier-empty-icon" aria-hidden="true">
                🧪
              </div>
              <h3>等待创建测试订单</h3>
              <p>
                在左侧选择套餐、填入示例邮箱（如 <code>demo@example.com</code>），点击创建测试订单后，
                这里会出现沙盒收银台，可分别演练<strong>支付成功</strong>与<strong>支付失败</strong>流程。
              </p>
              <div className="order-preview-mini">
                <span>当前已选</span>
                <strong>
                  {selectedPlan.name} · {selectedPlan.priceText}
                  {selectedPlan.unit}
                </strong>
              </div>
            </div>
          ) : (
            <div className={`receipt-box is-${activeOrder.status}`}>
              <div className="receipt-top">
                <span className={`order-status ${STATUS_BADGE[activeOrder.status]?.cls || ''}`}>
                  {STATUS_BADGE[activeOrder.status]?.text || activeOrder.status}
                </span>
                <span className="order-test-tag">TEST MODE</span>
              </div>

              <dl className="receipt-dl">
                <div>
                  <dt>测试订单号</dt>
                  <dd>
                    <code>{activeOrder.order_no}</code>
                  </dd>
                </div>
                <div>
                  <dt>购买商品</dt>
                  <dd>{activeOrder.plan_name}</dd>
                </div>
                <div>
                  <dt>测试金额</dt>
                  <dd className="receipt-amount">{formatYuan(activeOrder.amount_cents)}（模拟）</dd>
                </div>
                <div>
                  <dt>接收邮箱</dt>
                  <dd>{activeOrder.customer_email}</dd>
                </div>
                <div>
                  <dt>支付渠道</dt>
                  <dd>{activeOrder.payment_channel}</dd>
                </div>
                <div>
                  <dt>创建时间</dt>
                  <dd>{formatTime(activeOrder.created_at)}</dd>
                </div>
                {activeOrder.paid_at && (
                  <div>
                    <dt>支付时间</dt>
                    <dd>{formatTime(activeOrder.paid_at)}</dd>
                  </div>
                )}
              </dl>

              {activeOrder.status === 'pending' && (
                <div className="sim-actions">
                  <p className="sim-tip">订单已创建，请选择要模拟的沙盒支付结果：</p>
                  <button
                    type="button"
                    className="btn sim-ok"
                    disabled={Boolean(processingOutcome)}
                    onClick={() => handleSimulateOutcome('paid')}
                  >
                    <IconCheck size={17} strokeWidth={2.8} />
                    {processingOutcome === 'paid'
                      ? '正在回调 payment.succeeded…'
                      : '模拟支付成功（解锁 Pro / 到账点数）'}
                  </button>
                  <button
                    type="button"
                    className="btn sim-fail"
                    disabled={Boolean(processingOutcome)}
                    onClick={() => handleSimulateOutcome('failed')}
                  >
                    <IconXCircle size={17} />
                    {processingOutcome === 'failed'
                      ? '正在回调 payment.failed…'
                      : '模拟支付失败（卡片余额不足 / 拒付）'}
                  </button>
                </div>
              )}

              {activeOrder.status === 'paid' && (
                <div className="outcome-box ok">
                  <h4>
                    <IconCheck size={17} strokeWidth={3} />
                    测试支付成功，权益已即时开通
                  </h4>
                  <p>
                    {activeOrder.plan_id === 'credits-30'
                      ? '已为你到账 30 次永久创作点数，回到首页即可在顶部额度条看到最新余量。'
                      : '已为你即时解锁 Pro 会员测试状态，回到首页即可看到无限次创作标识。'}
                  </p>
                  <div className="outcome-links">
                    <Link href="/" className="btn primary inline-btn">
                      立即去首页体验 Pro
                      <IconArrowRight size={15} />
                    </Link>
                    <button
                      type="button"
                      className="btn inline-btn"
                      onClick={() => setActiveOrder(null)}
                    >
                      再测一笔新订单
                    </button>
                  </div>
                </div>
              )}

              {activeOrder.status === 'failed' && (
                <div className="outcome-box fail">
                  <h4>
                    <IconXCircle size={17} />
                    模拟支付失败（未扣款、未开通权益）
                  </h4>
                  <p>{activeOrder.fail_reason}</p>
                  <div className="outcome-links">
                    <button
                      type="button"
                      className="btn primary inline-btn"
                      onClick={() => handleSimulateOutcome('paid')}
                    >
                      重试并模拟支付成功
                    </button>
                    <button
                      type="button"
                      className="btn inline-btn"
                      onClick={() => setActiveOrder(null)}
                    >
                      重新下单
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </section>
      </div>

      <section className="section-block reveal" style={{ '--d': '180ms' }} aria-labelledby="order-history-heading">
        <div className="section-head">
          <h2 id="order-history-heading">最近测试订单记录（{orders.length} 笔）</h2>
          <p>优先从 Supabase 表 xhs_orders 读取，未建表时自动展示本机沙盒测试记录</p>
        </div>

        {orders.length === 0 ? (
          <div className="card empty-orders">
            <p>还没有测试订单，提交上方表单后即可在这里查看完整测试凭证。</p>
          </div>
        ) : (
          <div className="table-wrap card">
            <table className="compare-table orders-table">
              <thead>
                <tr>
                  <th>订单号</th>
                  <th>套餐</th>
                  <th>金额</th>
                  <th>邮箱</th>
                  <th>状态</th>
                  <th>时间</th>
                </tr>
              </thead>
              <tbody>
                {orders.map(order => {
                  const badge = STATUS_BADGE[order.status] || { text: order.status, cls: '' }
                  return (
                    <tr key={order.order_no}>
                      <td>
                        <code>{order.order_no}</code>
                      </td>
                      <td>{order.plan_name}</td>
                      <td>{formatYuan(order.amount_cents)}</td>
                      <td>{order.customer_email}</td>
                      <td>
                        <span className={`order-status ${badge.cls}`}>{badge.text}</span>
                      </td>
                      <td>{formatTime(order.created_at)}</td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <section className="card integration-card reveal" style={{ '--d': '220ms' }} aria-labelledby="waffo-heading">
        <h2 id="waffo-heading">未来正式接入 Waffo Pancake 收款对接位</h2>
        <p>
          Waffo Pancake 采用 MoR（Merchant of Record）模式，个人开发者无需单独注册海外公司即可接收全球信用卡、Apple Pay 与部分本地钱包付款。
          本项目已按生产架构预留好以下 4 个对接位：
        </p>
        <ol className="integration-steps">
          <li>
            <strong>商品映射位（app/lib/plans.js）</strong>：已为 3 个付费档位预留 <code>PROD_XHS_PRO_MONTHLY</code>、
            <code>PROD_XHS_PRO_YEARLY</code>、<code>PROD_XHS_CREDITS_30</code>，在 Waffo 控制台建好商品后一一替换。
          </li>
          <li>
            <strong>服务端下单位（app/api/checkout/route.js）</strong>：正式切换时在 <code>POST</code> 中调用
            <code>@waffo/pancake-ts</code> 创建托管收银台会话，前端跳转至 Waffo Hosted Checkout URL。
          </li>
          <li>
            <strong>Webhook 验签位（预留 /api/webhooks/waffo）</strong>：使用环境变量 <code>WAFFO_WEBHOOK_SECRET</code> 校验
            <code>X-Waffo-Signature</code>，按订单号做幂等更新 <code>public.xhs_orders</code>。
          </li>
          <li>
            <strong>数据库建表脚本（supabase_orders.sql）</strong>：已提供完整建表与 RLS 策略 SQL，在 Supabase SQL Editor 运行一次即可启用云端持久化订单表。
          </li>
        </ol>
      </section>
    </>
  )
}
