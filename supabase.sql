-- 小红书文案助手的历史记录表。在 Supabase 后台 SQL Editor 里整段粘贴，点 Run 执行一次即可
create table if not exists public.xhs_history (
  id bigint generated always as identity primary key,
  topic text not null,
  style text not null default '',
  content text not null default '',
  other_req text not null default '',
  result text not null,
  created_at timestamptz not null default now()
);

-- 历史记录按时间倒序读取
create index if not exists xhs_history_created_at_idx on public.xhs_history (created_at desc);

-- 只允许服务器（用 secret key）读写；别人拿到公开的 anon key 也碰不到这张表
alter table public.xhs_history enable row level security;
