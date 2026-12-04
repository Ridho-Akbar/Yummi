-- ============================================================================
-- YUMM! COMPLETE SUPABASE DATABASE SETUP (SINGLE-RUN / 1X INSERT)
-- ============================================================================
-- Run this entire file ONCE in Supabase SQL Editor on a fresh project.
-- Execution order is intentional: extensions -> tables -> indexes -> view ->
-- helpers & triggers -> RPC functions -> RLS policies -> storage -> seed data.
-- ============================================================================

-- 1. EXTENSIONS
create extension if not exists pgcrypto;

-- 2. TABLES
create table if not exists public.profiles (
  id uuid references auth.users on delete cascade primary key,
  display_name text,
  avatar_url text,
  phone text,
  role text not null default 'user' check (role in ('user', 'admin', 'superadmin')),
  created_at timestamptz default now()
);

create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  description text,
  price numeric not null check (price >= 0),
  image_url text,
  is_available boolean not null default true,
  ready_stock integer not null default 0 check (ready_stock >= 0),
  daily_capacity integer not null default 0 check (daily_capacity >= 0),
  min_order_qty integer not null default 1 check (min_order_qty >= 1),
  created_at timestamptz default now()
);

create table if not exists public.schedule (
  id uuid primary key default gen_random_uuid(),
  date date not null unique,
  is_available boolean default true,
  note text
);

create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  order_code text not null,
  user_id uuid references auth.users on delete set null,
  customer_name text not null,
  customer_phone text not null,
  customer_address text,
  order_date date not null,
  items jsonb not null,
  total numeric not null check (total >= 0),
  status text default 'pending' check (status in ('pending', 'confirmed', 'done', 'cancelled')),
  payment_status text not null default 'unpaid' check (payment_status in ('unpaid', 'dp', 'paid')),
  amount_paid numeric not null default 0 check (amount_paid >= 0),
  note text,
  is_anonymous boolean default false,
  deleted_at timestamptz,
  created_at timestamptz default now()
);

create table if not exists public.order_rate_limit (
  id uuid primary key default gen_random_uuid(),
  ip_hash text not null,
  created_at timestamptz default now()
);

create table if not exists public.password_attempts (
  id uuid primary key default gen_random_uuid(),
  ip_hash text not null,
  success boolean not null default false,
  created_at timestamptz default now()
);

create table if not exists public.order_status_logs (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders on delete cascade,
  from_status text not null,
  to_status text not null,
  changed_by uuid references auth.users on delete set null,
  created_at timestamptz default now()
);

create table if not exists public.order_payment_logs (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders on delete cascade,
  from_status text,
  to_status text not null,
  from_amount numeric,
  to_amount numeric not null,
  changed_by uuid references auth.users on delete set null,
  created_at timestamptz default now()
);

create table if not exists public.role_change_logs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users on delete cascade,
  changed_by uuid references auth.users on delete set null,
  old_role text not null,
  new_role text not null,
  created_at timestamptz default now()
);

create table if not exists public.notifications (
  id uuid primary key default gen_random_uuid(),
  type text not null check (type in ('new_order', 'admin_promoted', 'admin_demoted', 'system')),
  title text not null,
  body text,
  link_url text,
  is_read boolean not null default false,
  created_at timestamptz default now()
);

create table if not exists public.capacity_alerts (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products on delete cascade,
  order_date date not null,
  notified_at timestamptz default now(),
  unique (product_id, order_date)
);

create table if not exists public.site_settings (
  key text primary key,
  value jsonb not null default '{}'::jsonb,
  updated_at timestamptz default now()
);

create table if not exists public.faqs (
  id uuid primary key default gen_random_uuid(),
  question text not null,
  answer text not null,
  sort_order int not null default 0,
  is_active boolean not null default true,
  created_at timestamptz default now()
);

create table if not exists public.social_links (
  id uuid primary key default gen_random_uuid(),
  platform text not null,
  url text not null,
  sort_order int not null default 0,
  is_active boolean not null default true,
  created_at timestamptz default now()
);

create table if not exists public.homepage_pins (
  id uuid primary key default gen_random_uuid(),
  category text not null check (category in ('latest', 'terlaris', 'best_seller')),
  product_id uuid not null references public.products on delete cascade,
  sort_order int not null default 0,
  created_at timestamptz default now(),
  unique (category, product_id)
);

create table if not exists public.carousel_images (
  id uuid primary key default gen_random_uuid(),
  image_url text not null,
  sort_order int not null default 0,
  created_at timestamptz default now()
);

create table if not exists public.settings_audit_logs (
  id uuid primary key default gen_random_uuid(),
  key text not null,
  changed_by uuid references auth.users on delete set null,
  action text not null,
  created_at timestamptz default now()
);

-- 3. INDEXES
create unique index if not exists orders_order_code_idx on public.orders (order_code);
create index if not exists orders_order_date_idx on public.orders (order_date);
create index if not exists orders_status_idx on public.orders (status);
create index if not exists orders_created_at_idx on public.orders (created_at desc);
create index if not exists orders_deleted_at_idx on public.orders (deleted_at) where deleted_at is null;
create index if not exists orders_payment_status_idx on public.orders (payment_status) where deleted_at is null;
create index if not exists order_rate_limit_ip_hash_idx on public.order_rate_limit (ip_hash, created_at desc);
create index if not exists password_attempts_ip_hash_idx on public.password_attempts (ip_hash, created_at desc);
create index if not exists order_status_logs_order_id_idx on public.order_status_logs (order_id, created_at desc);
create index if not exists order_payment_logs_order_id_idx on public.order_payment_logs (order_id, created_at desc);
create index if not exists role_change_logs_created_at_idx on public.role_change_logs (created_at desc);
create index if not exists role_change_logs_user_id_idx on public.role_change_logs (user_id);
create index if not exists notifications_unread_idx on public.notifications (created_at desc) where is_read = false;
create index if not exists notifications_created_at_idx on public.notifications (created_at desc);
create index if not exists capacity_alerts_product_date_idx on public.capacity_alerts (product_id, order_date);
create index if not exists faqs_sort_order_idx on public.faqs (sort_order, created_at);
create index if not exists social_links_sort_order_idx on public.social_links (sort_order, created_at);
create index if not exists homepage_pins_category_idx on public.homepage_pins (category, sort_order);
create index if not exists carousel_images_sort_order_idx on public.carousel_images (sort_order, created_at);
create index if not exists settings_audit_logs_created_at_idx on public.settings_audit_logs (created_at desc);
create index if not exists settings_audit_logs_key_idx on public.settings_audit_logs (key, created_at desc);

-- 4. PUBLIC VIEW FOR CALENDAR AVAILABILITY (HIDES PHONE & ADDRESS)
create or replace view public.public_orders
with (security_invoker = false) as
select
  id,
  order_date,
  customer_name,
  status
from public.orders
where deleted_at is null
  and status != 'cancelled';

grant select on public.public_orders to anon, authenticated;

-- 5. AUTH & ROLE HELPER FUNCTIONS + ORDER CODE TRIGGER
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, display_name, avatar_url)
  values (
    new.id,
    coalesce(
      new.raw_user_meta_data->>'full_name',
      new.raw_user_meta_data->>'name',
      split_part(new.email, '@', 1)
    ),
    new.raw_user_meta_data->>'avatar_url'
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

create or replace function public.is_admin()
returns boolean
language sql
security definer
stable
set search_path = public
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role in ('admin', 'superadmin')
  );
$$;

create or replace function public.is_superadmin()
returns boolean
language sql
security definer
stable
set search_path = public
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role = 'superadmin'
  );
$$;

create or replace function public.generate_order_code()
returns trigger
language plpgsql
as $$
declare
  v_prefix text;
  v_counter int;
begin
  v_prefix := 'YUM-' || to_char(coalesce(new.created_at, now()), 'YYYYMM') || '-';

  perform pg_advisory_xact_lock(hashtext(v_prefix));

  select coalesce(max(
    case
      when substring(order_code from length(v_prefix) + 1) ~ '^\d+$'
      then substring(order_code from length(v_prefix) + 1)::int
      else 0
    end
  ), 0) + 1
  into v_counter
  from public.orders
  where order_code like v_prefix || '%';

  new.order_code := v_prefix || lpad(v_counter::text, 4, '0');
  return new;
end;
$$;

drop trigger if exists generate_order_code_trigger on public.orders;
create trigger generate_order_code_trigger
  before insert on public.orders
  for each row
  when (new.order_code is null or new.order_code = '')
  execute function public.generate_order_code();

-- 6. APPLICATION RPC FUNCTIONS

-- 6a. Capacity for a specific date
create or replace function public.get_product_capacity_for_date(p_order_date date)
returns table (
  product_id uuid,
  daily_capacity int,
  used_qty int,
  remaining int
)
language sql
security definer
stable
set search_path = public
as $$
  with ordered as (
    select
      (item->>'productId')::uuid as pid,
      sum(coalesce((item->>'qty')::int, 0))::int as qty
    from public.orders o,
      lateral jsonb_array_elements(o.items) as item
    where o.order_date = p_order_date
      and o.deleted_at is null
      and o.status != 'cancelled'
      and (item->>'productId') is not null
    group by 1
  )
  select
    p.id as product_id,
    p.daily_capacity::int,
    coalesce(ordered.qty, 0)::int as used_qty,
    greatest(p.daily_capacity - coalesce(ordered.qty, 0), 0)::int as remaining
  from public.products p
  left join ordered on ordered.pid = p.id;
$$;

grant execute on function public.get_product_capacity_for_date(date) to anon, authenticated;

-- 6b. Check and create >=80% capacity alert
create or replace function public.check_and_create_capacity_alert(
  p_product_id uuid,
  p_order_date date
)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_name text;
  v_cap int;
  v_used int;
  v_util numeric;
  v_exists boolean;
begin
  select name, daily_capacity into v_name, v_cap
  from public.products
  where id = p_product_id;

  if v_name is null or coalesce(v_cap, 0) <= 0 then
    return jsonb_build_object('alert', false);
  end if;

  select coalesce(sum((item->>'qty')::int), 0)
  into v_used
  from public.orders o,
    lateral jsonb_array_elements(o.items) as item
  where o.order_date = p_order_date
    and o.deleted_at is null
    and o.status != 'cancelled'
    and (item->>'productId')::uuid = p_product_id;

  v_util := round((v_used::numeric / v_cap::numeric) * 100, 1);

  if v_util < 80 then
    return jsonb_build_object('alert', false);
  end if;

  select exists (
    select 1 from public.capacity_alerts
    where product_id = p_product_id and order_date = p_order_date
  ) into v_exists;

  if v_exists then
    return jsonb_build_object('alert', false);
  end if;

  insert into public.capacity_alerts (product_id, order_date)
  values (p_product_id, p_order_date)
  on conflict (product_id, order_date) do nothing;

  return jsonb_build_object(
    'alert', true,
    'product_name', v_name,
    'used', v_used,
    'capacity', v_cap,
    'utilization', v_util
  );
end;
$$;

grant execute on function public.check_and_create_capacity_alert(uuid, date) to anon, authenticated;

-- 6c. Total sales per product (for menu sorting)
create or replace function public.get_product_total_sales()
returns table (
  product_id uuid,
  total_sold bigint
)
language sql
security definer
stable
set search_path = public
as $$
  select
    (item->>'productId')::uuid as product_id,
    sum(coalesce((item->>'qty')::bigint, 0)) as total_sold
  from public.orders o,
    lateral jsonb_array_elements(o.items) as item
  where o.deleted_at is null
    and o.status in ('confirmed', 'done')
    and (item->>'productId') is not null
  group by 1;
$$;

grant execute on function public.get_product_total_sales() to anon, authenticated;

-- 6d. Top selling products (homepage featured sections)
create or replace function public.get_top_selling_products(
  p_days int default null,
  p_limit int default 10
)
returns table (
  product_id uuid,
  total_qty bigint
)
language sql
security definer
stable
set search_path = public
as $$
  select
    (item->>'productId')::uuid as product_id,
    sum(coalesce((item->>'qty')::bigint, 0)) as total_qty
  from public.orders o,
    lateral jsonb_array_elements(o.items) as item
  where o.deleted_at is null
    and o.status != 'cancelled'
    and (item->>'productId') is not null
    and (p_days is null or o.created_at >= now() - make_interval(days => p_days))
  group by 1
  order by total_qty desc
  limit greatest(coalesce(p_limit, 10), 1);
$$;

grant execute on function public.get_top_selling_products(int, int) to anon, authenticated;

-- 6e. Capacity utilization alerts (>= 80%) for admin dashboard
create or replace function public.get_capacity_utilization()
returns table (
  order_date date,
  product_id uuid,
  product_name text,
  daily_capacity int,
  used_qty int,
  utilization numeric
)
language sql
security definer
stable
set search_path = public
as $$
  with usage as (
    select
      o.order_date,
      (item->>'productId')::uuid as pid,
      sum(coalesce((item->>'qty')::int, 0))::int as used_qty
    from public.orders o,
      lateral jsonb_array_elements(o.items) as item
    where o.deleted_at is null
      and o.status != 'cancelled'
      and o.order_date >= current_date
      and (item->>'productId') is not null
    group by 1, 2
  )
  select
    u.order_date,
    p.id as product_id,
    p.name as product_name,
    p.daily_capacity::int,
    u.used_qty,
    round((u.used_qty::numeric / p.daily_capacity::numeric) * 100, 1) as utilization
  from usage u
  join public.products p on p.id = u.pid
  where public.is_admin()
    and p.daily_capacity > 0
    and (u.used_qty::numeric / p.daily_capacity::numeric) >= 0.8
  order by u.order_date asc, utilization desc;
$$;

grant execute on function public.get_capacity_utilization() to authenticated;

-- 6f. Monthly revenue report
create or replace function public.get_monthly_revenue(p_months int default 12)
returns table (
  month_key text,
  month_label text,
  order_count bigint,
  revenue numeric
)
language sql
security definer
stable
set search_path = public
as $$
  with months as (
    select date_trunc('month', current_date) - make_interval(months => gs.n) as m
    from generate_series(0, greatest(coalesce(p_months, 12) - 1, 0)) as gs(n)
  )
  select
    to_char(m.m, 'YYYY-MM') as month_key,
    to_char(m.m, 'Mon YYYY') as month_label,
    count(o.id) as order_count,
    coalesce(sum(o.total), 0)::numeric as revenue
  from months m
  left join public.orders o
    on date_trunc('month', o.order_date::timestamp) = m.m
    and o.deleted_at is null
    and o.status in ('confirmed', 'done')
  where public.is_admin()
  group by m.m
  order by m.m asc;
$$;

grant execute on function public.get_monthly_revenue(int) to authenticated;

-- 6g. Top products for date range
create or replace function public.get_top_products(
  p_start_date date,
  p_end_date date,
  p_limit int default 10
)
returns table (
  product_id uuid,
  product_name text,
  total_qty bigint,
  total_revenue numeric
)
language sql
security definer
stable
set search_path = public
as $$
  select
    (item->>'productId')::uuid as product_id,
    coalesce(max(item->>'name'), 'Dish') as product_name,
    sum(coalesce((item->>'qty')::bigint, 0)) as total_qty,
    sum(coalesce((item->>'qty')::numeric, 0) * coalesce((item->>'price')::numeric, 0)) as total_revenue
  from public.orders o,
    lateral jsonb_array_elements(o.items) as item
  where public.is_admin()
    and o.deleted_at is null
    and o.status in ('confirmed', 'done')
    and o.order_date >= p_start_date
    and o.order_date <= p_end_date
  group by 1
  order by total_qty desc, total_revenue desc
  limit greatest(coalesce(p_limit, 10), 1);
$$;

grant execute on function public.get_top_products(date, date, int) to authenticated;

-- 6h. Top customers for date range
create or replace function public.get_top_customers(
  p_start_date date,
  p_end_date date,
  p_limit int default 10
)
returns table (
  customer_phone text,
  customer_name text,
  order_count bigint,
  total_spent numeric
)
language sql
security definer
stable
set search_path = public
as $$
  select
    o.customer_phone,
    max(o.customer_name) as customer_name,
    count(o.id) as order_count,
    coalesce(sum(o.total), 0)::numeric as total_spent
  from public.orders o
  where public.is_admin()
    and o.deleted_at is null
    and o.status in ('confirmed', 'done')
    and o.order_date >= p_start_date
    and o.order_date <= p_end_date
  group by o.customer_phone
  order by total_spent desc, order_count desc
  limit greatest(coalesce(p_limit, 10), 1);
$$;

grant execute on function public.get_top_customers(date, date, int) to authenticated;

-- 6i. Order status timeline
create or replace function public.get_order_timeline(p_order_id uuid)
returns table (
  id uuid,
  from_status text,
  to_status text,
  changed_by uuid,
  changed_by_name text,
  changed_by_email text,
  created_at timestamptz
)
language sql
security definer
stable
set search_path = public
as $$
  select
    l.id,
    l.from_status,
    l.to_status,
    l.changed_by,
    p.display_name as changed_by_name,
    u.email::text as changed_by_email,
    l.created_at
  from public.order_status_logs l
  left join public.profiles p on p.id = l.changed_by
  left join auth.users u on u.id = l.changed_by
  where public.is_admin()
    and l.order_id = p_order_id
  order by l.created_at desc;
$$;

grant execute on function public.get_order_timeline(uuid) to authenticated;

-- 6j. Order payment timeline
create or replace function public.get_order_payment_timeline(p_order_id uuid)
returns table (
  id uuid,
  from_status text,
  to_status text,
  from_amount numeric,
  to_amount numeric,
  changed_by uuid,
  changed_by_name text,
  changed_by_email text,
  created_at timestamptz
)
language sql
security definer
stable
set search_path = public
as $$
  select
    l.id,
    l.from_status,
    l.to_status,
    l.from_amount,
    l.to_amount,
    l.changed_by,
    p.display_name as changed_by_name,
    u.email::text as changed_by_email,
    l.created_at
  from public.order_payment_logs l
  left join public.profiles p on p.id = l.changed_by
  left join auth.users u on u.id = l.changed_by
  where public.is_admin()
    and l.order_id = p_order_id
  order by l.created_at desc;
$$;

grant execute on function public.get_order_payment_timeline(uuid) to authenticated;

-- 6k. Update order status with capacity guard + audit log
create or replace function public.update_order_status(
  p_order_id uuid,
  p_new_status text
)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_order public.orders%rowtype;
  v_item jsonb;
  v_pid uuid;
  v_qty int;
  v_pname text;
  v_cap int;
  v_used int;
begin
  if not public.is_admin() then
    return jsonb_build_object('error', 'Access denied.');
  end if;

  if p_new_status not in ('pending', 'confirmed', 'done', 'cancelled') then
    return jsonb_build_object('error', 'Invalid order status.');
  end if;

  select * into v_order
  from public.orders
  where id = p_order_id and deleted_at is null
  for update;

  if not found then
    return jsonb_build_object('error', 'Order not found.');
  end if;

  if v_order.status = p_new_status then
    return jsonb_build_object('success', true, 'no_change', true);
  end if;

  -- Check daily capacity when activating a previously cancelled order
  if v_order.status = 'cancelled' and p_new_status in ('pending', 'confirmed', 'done') then
    for v_item in select * from jsonb_array_elements(v_order.items) loop
      v_pid := (v_item->>'productId')::uuid;
      v_qty := coalesce((v_item->>'qty')::int, 0);
      if v_pid is not null and v_qty > 0 then
        select name, daily_capacity into v_pname, v_cap from public.products where id = v_pid;
        if coalesce(v_cap, 0) > 0 then
          select coalesce(sum((it->>'qty')::int), 0)
          into v_used
          from public.orders o, lateral jsonb_array_elements(o.items) it
          where o.order_date = v_order.order_date
            and o.deleted_at is null
            and o.status != 'cancelled'
            and o.id != v_order.id
            and (it->>'productId')::uuid = v_pid;

          if v_used + v_qty > v_cap then
            return jsonb_build_object('error', coalesce(v_pname, 'Product') || ' capacity is full on that date.');
          end if;
        end if;
      end if;
    end loop;
  end if;

  update public.orders
  set status = p_new_status
  where id = p_order_id;

  insert into public.order_status_logs (order_id, from_status, to_status, changed_by)
  values (p_order_id, coalesce(v_order.status, 'pending'), p_new_status, auth.uid());

  return jsonb_build_object(
    'success', true,
    'old_status', v_order.status,
    'new_status', p_new_status
  );
end;
$$;

grant execute on function public.update_order_status(uuid, text) to authenticated;

-- 6l. Update order payment status + audit log
create or replace function public.update_order_payment(
  p_order_id uuid,
  p_new_status text,
  p_amount_paid numeric
)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_order public.orders%rowtype;
  v_amount numeric;
begin
  if not public.is_admin() then
    return jsonb_build_object('error', 'Access denied.');
  end if;

  if p_new_status not in ('unpaid', 'dp', 'paid') then
    return jsonb_build_object('error', 'Invalid payment status.');
  end if;

  select * into v_order
  from public.orders
  where id = p_order_id and deleted_at is null
  for update;

  if not found then
    return jsonb_build_object('error', 'Order not found.');
  end if;

  v_amount := case
    when p_new_status = 'unpaid' then 0
    when p_new_status = 'paid' then v_order.total
    else greatest(coalesce(p_amount_paid, 0), 0)
  end;

  if p_new_status = 'dp' and (v_amount <= 0 or v_amount >= v_order.total) then
    return jsonb_build_object('error', 'Deposit must be greater than 0 and less than order total.');
  end if;

  if v_order.payment_status = p_new_status and v_order.amount_paid = v_amount then
    return jsonb_build_object('success', true, 'no_change', true);
  end if;

  update public.orders
  set payment_status = p_new_status,
      amount_paid = v_amount
  where id = p_order_id;

  insert into public.order_payment_logs (order_id, from_status, to_status, from_amount, to_amount, changed_by)
  values (p_order_id, v_order.payment_status, p_new_status, v_order.amount_paid, v_amount, auth.uid());

  return jsonb_build_object('success', true);
end;
$$;

grant execute on function public.update_order_payment(uuid, text, numeric) to authenticated;

-- 6m. Update order details & items
create or replace function public.update_order_data(
  p_order_id uuid,
  p_customer_name text,
  p_customer_phone text,
  p_customer_address text,
  p_order_date date,
  p_note text,
  p_items jsonb
)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_order public.orders%rowtype;
  v_item jsonb;
  v_prod public.products%rowtype;
  v_built_items jsonb := '[]'::jsonb;
  v_total numeric := 0;
  v_qty int;
begin
  if not public.is_admin() then
    return jsonb_build_object('error', 'Access denied.');
  end if;

  select * into v_order
  from public.orders
  where id = p_order_id and deleted_at is null
  for update;

  if not found then
    return jsonb_build_object('error', 'Order not found.');
  end if;

  if v_order.status = 'pending' and jsonb_array_length(coalesce(p_items, '[]'::jsonb)) > 0 then
    for v_item in select * from jsonb_array_elements(p_items) loop
      select * into v_prod from public.products where id = (v_item->>'productId')::uuid;
      v_qty := greatest(coalesce((v_item->>'qty')::int, 1), 1);
      if v_prod.id is not null then
        v_built_items := v_built_items || jsonb_build_object(
          'productId', v_prod.id,
          'name', v_prod.name,
          'price', v_prod.price,
          'qty', v_qty
        );
        v_total := v_total + (v_prod.price * v_qty);
      end if;
    end loop;

    update public.orders
    set customer_name = p_customer_name,
        customer_phone = p_customer_phone,
        customer_address = p_customer_address,
        order_date = p_order_date,
        note = nullif(p_note, ''),
        items = v_built_items,
        total = v_total
    where id = p_order_id;
  else
    v_total := v_order.total;
    update public.orders
    set customer_name = p_customer_name,
        customer_phone = p_customer_phone,
        customer_address = p_customer_address,
        order_date = p_order_date,
        note = nullif(p_note, '')
    where id = p_order_id;
  end if;

  return jsonb_build_object('success', true, 'total', v_total);
end;
$$;

grant execute on function public.update_order_data(uuid, text, text, text, date, text, jsonb) to authenticated;

-- 6n. Soft delete order
create or replace function public.soft_delete_order(p_order_id uuid)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
begin
  if not public.is_admin() then
    return jsonb_build_object('error', 'Access denied.');
  end if;

  update public.orders
  set deleted_at = now()
  where id = p_order_id and deleted_at is null;

  if not found then
    return jsonb_build_object('error', 'Order not found.');
  end if;

  return jsonb_build_object('success', true);
end;
$$;

grant execute on function public.soft_delete_order(uuid) to authenticated;

-- 6o. User & Role management RPCs
create or replace function public.list_users_with_profile(
  p_query text default '',
  p_role text default null
)
returns table (
  id uuid,
  email text,
  display_name text,
  avatar_url text,
  phone text,
  role text,
  created_at timestamptz
)
language sql
security definer
stable
set search_path = public
as $$
  select
    p.id,
    u.email::text,
    p.display_name,
    p.avatar_url,
    p.phone,
    p.role,
    p.created_at
  from public.profiles p
  join auth.users u on u.id = p.id
  where public.is_admin()
    and (p_role is null or p.role = p_role)
    and (
      coalesce(trim(p_query), '') = ''
      or p.display_name ilike '%' || trim(p_query) || '%'
      or u.email ilike '%' || trim(p_query) || '%'
    )
  order by
    case p.role when 'superadmin' then 1 when 'admin' then 2 else 3 end,
    p.created_at desc;
$$;

grant execute on function public.list_users_with_profile(text, text) to authenticated;

create or replace function public.list_role_change_logs(
  p_limit int default 20,
  p_offset int default 0,
  p_days int default null
)
returns table (
  id uuid,
  user_id uuid,
  user_display_name text,
  user_email text,
  changed_by uuid,
  changed_by_display_name text,
  changed_by_email text,
  old_role text,
  new_role text,
  created_at timestamptz
)
language sql
security definer
stable
set search_path = public
as $$
  select
    l.id,
    l.user_id,
    up.display_name as user_display_name,
    uu.email::text as user_email,
    l.changed_by,
    cp.display_name as changed_by_display_name,
    cu.email::text as changed_by_email,
    l.old_role,
    l.new_role,
    l.created_at
  from public.role_change_logs l
  left join public.profiles up on up.id = l.user_id
  left join auth.users uu on uu.id = l.user_id
  left join public.profiles cp on cp.id = l.changed_by
  left join auth.users cu on cu.id = l.changed_by
  where public.is_admin()
    and (p_days is null or l.created_at >= now() - make_interval(days => p_days))
  order by l.created_at desc
  limit greatest(coalesce(p_limit, 20), 1)
  offset greatest(coalesce(p_offset, 0), 0);
$$;

grant execute on function public.list_role_change_logs(int, int, int) to authenticated;

create or replace function public.count_role_change_logs(p_days int default null)
returns int
language sql
security definer
stable
set search_path = public
as $$
  select count(*)::int
  from public.role_change_logs l
  where public.is_admin()
    and (p_days is null or l.created_at >= now() - make_interval(days => p_days));
$$;

grant execute on function public.count_role_change_logs(int) to authenticated;

create or replace function public.set_user_role(
  p_user_id uuid,
  p_new_role text
)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_viewer_role text;
  v_target_role text;
begin
  select role into v_viewer_role from public.profiles where id = auth.uid();

  if v_viewer_role not in ('admin', 'superadmin') then
    return jsonb_build_object('error', 'Access denied.');
  end if;

  if p_user_id = auth.uid() then
    return jsonb_build_object('error', 'You cannot change your own role.');
  end if;

  if p_new_role not in ('user', 'admin') then
    return jsonb_build_object('error', 'Target role must be user or admin.');
  end if;

  select role into v_target_role from public.profiles where id = p_user_id for update;
  if not found then
    return jsonb_build_object('error', 'User not found.');
  end if;

  if v_target_role = 'superadmin' then
    return jsonb_build_object('error', 'Superadmin role cannot be modified via dashboard.');
  end if;

  if v_target_role = 'admin' and p_new_role = 'user' and v_viewer_role != 'superadmin' then
    return jsonb_build_object('error', 'Only superadmins can demote admins.');
  end if;

  if v_target_role = p_new_role then
    return jsonb_build_object('success', true);
  end if;

  update public.profiles set role = p_new_role where id = p_user_id;

  insert into public.role_change_logs (user_id, changed_by, old_role, new_role)
  values (p_user_id, auth.uid(), v_target_role, p_new_role);

  return jsonb_build_object('success', true);
end;
$$;

grant execute on function public.set_user_role(uuid, text) to authenticated;

-- 7. ROW LEVEL SECURITY (RLS)
alter table public.profiles enable row level security;
alter table public.products enable row level security;
alter table public.schedule enable row level security;
alter table public.orders enable row level security;
alter table public.order_rate_limit enable row level security;
alter table public.password_attempts enable row level security;
alter table public.order_status_logs enable row level security;
alter table public.order_payment_logs enable row level security;
alter table public.role_change_logs enable row level security;
alter table public.notifications enable row level security;
alter table public.capacity_alerts enable row level security;
alter table public.site_settings enable row level security;
alter table public.faqs enable row level security;
alter table public.social_links enable row level security;
alter table public.homepage_pins enable row level security;
alter table public.carousel_images enable row level security;
alter table public.settings_audit_logs enable row level security;

-- Profiles
create policy "Users view own profile" on public.profiles
  for select using (auth.uid() = id);
create policy "Users update own profile" on public.profiles
  for update using (auth.uid() = id);
create policy "Admin view all profiles" on public.profiles
  for select using (public.is_admin());

-- Products
create policy "Public view available products" on public.products
  for select using (is_available = true);
create policy "Admin full access products" on public.products
  for all using (public.is_admin());

-- Schedule
create policy "Public view schedule" on public.schedule
  for select using (true);
create policy "Admin full access schedule" on public.schedule
  for all using (public.is_admin());

-- Orders
create policy "Anyone create order" on public.orders
  for insert with check (true);
create policy "Users view own orders" on public.orders
  for select using (auth.uid() = user_id);
create policy "Admin full access orders" on public.orders
  for all using (public.is_admin());

-- Audit & Capacity Logs
create policy "Admin view all order logs" on public.order_status_logs
  for select using (public.is_admin());
create policy "Admin view all payment logs" on public.order_payment_logs
  for select using (public.is_admin());
create policy "Admin view all role logs" on public.role_change_logs
  for select using (public.is_admin());
create policy "Admin view all capacity alerts" on public.capacity_alerts
  for all using (public.is_admin());

-- Notifications
create policy "Admin view all notifications" on public.notifications
  for select using (public.is_admin());
create policy "Admin insert notifications" on public.notifications
  for insert with check (public.is_admin());
create policy "Admin update notifications" on public.notifications
  for update using (public.is_admin());
create policy "Admin delete notifications" on public.notifications
  for delete using (public.is_admin());

-- Site Settings
create policy "Public read site settings" on public.site_settings
  for select using (true);
create policy "Admin write site settings" on public.site_settings
  for all using (public.is_admin());

-- FAQs
create policy "Public read active faqs" on public.faqs
  for select using (is_active = true);
create policy "Admin full access faqs" on public.faqs
  for all using (public.is_admin());

-- Social Links
create policy "Public read active social links" on public.social_links
  for select using (is_active = true);
create policy "Admin full access social links" on public.social_links
  for all using (public.is_admin());

-- Homepage Pins
create policy "Public read homepage pins" on public.homepage_pins
  for select using (true);
create policy "Admin full access homepage pins" on public.homepage_pins
  for all using (public.is_admin());

-- Carousel Images
create policy "Public read carousel" on public.carousel_images
  for select using (true);
create policy "Admin full access carousel" on public.carousel_images
  for all using (public.is_admin());

-- Settings Audit Logs
create policy "Admin view settings audit logs" on public.settings_audit_logs
  for select using (public.is_admin());
create policy "Admin insert settings audit logs" on public.settings_audit_logs
  for insert with check (public.is_admin());

-- 8. STORAGE BUCKET & POLICIES ("product-images")
insert into storage.buckets (id, name, public)
values ('product-images', 'product-images', true)
on conflict (id) do nothing;

create policy "Public read product images" on storage.objects
  for select using (bucket_id = 'product-images');
create policy "Admin upload product images" on storage.objects
  for insert with check (bucket_id = 'product-images' and public.is_admin());
create policy "Admin update product images" on storage.objects
  for update using (bucket_id = 'product-images' and public.is_admin());
create policy "Admin delete product images" on storage.objects
  for delete using (bucket_id = 'product-images' and public.is_admin());

-- 9. DEFAULT SEED DATA (SITE SETTINGS)
insert into public.site_settings (key, value) values
  ('store_info', '{
    "name": "Yumm!",
    "logoUrl": null,
    "tagline": "Daily pre-order & homestyle catering kitchen",
    "address": "",
    "phone": "",
    "email": "",
    "hours": ""
  }'::jsonb),
  ('hero', '{
    "kicker": "Daily Pre-Order & Catering Kitchen",
    "tagline": "Warm, freshly cooked meals & catering for every occasion",
    "subtitle": "Cooked fresh every morning from our kitchen. Order ready-to-eat dishes today or schedule event catering with fast confirmation.",
    "imageUrl": "/images/hero-spread.jpg",
    "imageBadge": "Fresh From Our Kitchen",
    "imageCaption": "Signature Rice Bowls, Group Meal Boxes & Traditional Sharing Platters",
    "metrics": [
      {"label": "Menu Selection", "value": "10+ Dishes"},
      {"label": "Pre-Order Lead", "value": "Min. 1 Day"},
      {"label": "Serving Options", "value": "Box & Platter"}
    ],
    "promises": [
      {"title": "Cooked on Delivery Day", "detail": "Freshly prepared spices daily, never frozen stock"},
      {"title": "Live Daily Quota", "detail": "Check open kitchen slots directly on our calendar"},
      {"title": "Neat, Spill-Safe Packing", "detail": "Sauces and condiments packed separately for freshness"},
      {"title": "Single Box to Catering", "detail": "Ready for daily lunches or large family & office events"}
    ]
  }'::jsonb),
  ('why_choose', '[
    {"title": "Fast Confirmation", "desc": "Your pre-order request is confirmed within hours."},
    {"title": "Consistent Quality", "desc": "Every dish is freshly cooked on delivery morning."},
    {"title": "On-Schedule Delivery", "desc": "Accurate portion counts and neat spill-proof packing."}
  ]'::jsonb),
  ('testimonials', '[
    {
      "quote": "We ordered 30 grilled chicken sambal boxes for our quarterly office meeting. Arrived warm at 11:45, sauces packed neatly on the side, and everyone finished their box.",
      "author": "Dimas Hartono",
      "context": "Office Event Coordinator · Kemang",
      "menu": "Grilled Chicken Sambal Box"
    },
    {
      "quote": "The beef rendang and sharing platter saved our family gathering. Rich spices, tender beef, and the admin checked in politely two days ahead.",
      "author": "Ratna Wijaya",
      "context": "Family Gathering · South Jakarta",
      "menu": "Sharing Platter & Beef Rendang"
    },
    {
      "quote": "Love the live calendar—we immediately see open kitchen dates before placing an order. The salmon mentai and chili oil noodles are our team''s weekly favorite.",
      "author": "Karina Putri",
      "context": "Creative Team · Senopati",
      "menu": "Salmon Mentai & Chili Oil Noodles"
    }
  ]'::jsonb),
  ('how_to_order', '[
    {"title": "Pick Your Dishes", "desc": "Choose from today''s ready menu or pre-order quantities for your event."},
    {"title": "Fill Delivery Details", "desc": "Enter your name, WhatsApp number, and delivery address."},
    {"title": "Select Date & Confirm", "desc": "Pick an available date on the calendar and receive quick confirmation."}
  ]'::jsonb),
  ('whatsapp', '{"url": "", "floatingEnabled": false}'::jsonb),
  ('footer', '{"tagline": "", "copyright": ""}'::jsonb),
  ('homepage_config', '{"latestCount": 3, "terlarisCount": 3, "bestSellerCount": 3}'::jsonb),
  ('order_access', '{"passwordHash": "", "updatedAt": null, "updatedBy": null}'::jsonb)
on conflict (key) do nothing;

-- ============================================================================
-- AFTER RUNNING THIS SCRIPT:
-- 1. Sign in once with Google inside your deployed/local app so your row is
--    created in public.profiles.
-- 2. In Supabase Table Editor -> public.profiles, locate your user row and
--    change its `role` column value from 'user' to 'superadmin'.
-- ============================================================================
