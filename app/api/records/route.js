import { getSupabase } from '../../lib/supabase'

// 每次请求都实时查库；不加的话，打包时会把当时的查询结果当成静态页面缓存下来
export const dynamic = 'force-dynamic'

export async function GET(request) {
  const { searchParams } = new URL(request.url)
  const limit = Math.min(Math.max(parseInt(searchParams.get('limit')) || 50, 1), 50)

  const { data, count, error } = await getSupabase()
    .from('xhs_history')
    .select('*', { count: 'exact' })
    .order('created_at', { ascending: false })
    .limit(limit)

  if (error) {
    console.error('Supabase read error:', error)
    return Response.json({ error: '读取历史记录失败' }, { status: 500 })
  }

  // 列表只返回最近几条，首页的「查看全部 N 篇」要用总数
  return Response.json(data, { headers: { 'X-Total-Count': String(count ?? data.length) } })
}

export async function POST(request) {
  const body = await request.json().catch(() => null)
  if (!body?.topic || !body?.result) {
    return Response.json({ error: '缺少必要字段' }, { status: 400 })
  }

  const { data, error } = await getSupabase()
    .from('xhs_history')
    .insert({
      topic: body.topic,
      style: body.style || '',
      content: body.content || '',
      other_req: body.other || '',
      result: body.result,
    })
    .select('id')
    .single()

  if (error) {
    console.error('Supabase insert error:', error)
    return Response.json({ error: '保存失败' }, { status: 500 })
  }

  return Response.json({ ok: true, id: data.id })
}

export async function DELETE(request) {
  const { searchParams } = new URL(request.url)
  const id = searchParams.get('id')
  if (!id) {
    return Response.json({ error: '缺少 id' }, { status: 400 })
  }

  const { error } = await getSupabase()
    .from('xhs_history')
    .delete()
    .eq('id', id)

  if (error) {
    console.error('Supabase delete error:', error)
    return Response.json({ error: '删除失败' }, { status: 500 })
  }

  return Response.json({ ok: true })
}
