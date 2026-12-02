-- 小红书文案助手的测试/正式订单表（H5 支付闭环）
-- 在 Supabase 后台 SQL Editor 中整段粘贴并点击 Run 执行一次即可
create table if not exists public.xhs_orders (
  id bigint generated always as identity primary key,
  order_no text not null unique,
  plan_id text not null,
  plan_name text not null,
  amount_cents integer not null,
  currency text not null default 'CNY',
  customer_email text not null,
  payment_channel text not null default 'waffo_pancake_sandbox',
  status text not null default 'pending',
  fail_reason text not null default '',
  is_test boolean not null default true,
  created_at timestamptz not null default now(),
  paid_at timestamptz
);

-- 按下单时间倒序读取订单历史
create index if not exists xhs_orders_created_at_idx on public.xhs_orders (created_at desc);

-- 只允许服务端密钥（service_role / secret key）读写，防止前端公开 anon key 直接篡改订单
alter table public.xhs_orders enable row level security;
