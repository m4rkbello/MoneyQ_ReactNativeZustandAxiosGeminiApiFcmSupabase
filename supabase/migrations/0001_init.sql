create table profiles (
  id uuid primary key references auth.users on delete cascade,
  full_name text, currency text not null default 'PHP',
  created_at timestamptz not null default now());

create table accounts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  name text not null, type text not null default 'cash' check (type in ('cash','bank','ewallet','credit')),
  opening_balance numeric(14,2) not null default 0,
  created_at timestamptz not null default now(), unique (id, user_id));

create table categories (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  name text not null, kind text not null check (kind in ('income','expense')),
  unique (id, user_id), unique (user_id, name, kind));

create table transactions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  account_id uuid not null, to_account_id uuid, category_id uuid,
  type text not null check (type in ('income','expense','transfer')),
  amount numeric(14,2) not null check (amount > 0), note text,
  occurred_on date not null default current_date,
  created_at timestamptz not null default now(),
  check ((type = 'transfer') = (to_account_id is not null)),
  check (to_account_id <> account_id),
  foreign key (account_id, user_id) references accounts(id, user_id) on delete cascade,
  foreign key (to_account_id, user_id) references accounts(id, user_id) on delete cascade,
  foreign key (category_id, user_id) references categories(id, user_id) on delete set null (category_id));
create index on transactions (user_id, occurred_on desc);

create table budgets (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  category_id uuid not null, monthly_limit numeric(14,2) not null check (monthly_limit > 0),
  unique (user_id, category_id),
  foreign key (category_id, user_id) references categories(id, user_id) on delete cascade);

create table push_tokens (
  token text primary key,
  user_id uuid not null default auth.uid() references auth.users on delete cascade);

create table recurring_transactions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  account_id uuid not null, category_id uuid,
  type text not null check (type in ('income','expense')),
  amount numeric(14,2) not null check (amount > 0), note text,
  every interval not null default '1 month' check (every >= interval '1 day'),
  next_run date not null, active boolean not null default true,
  foreign key (account_id, user_id) references accounts(id, user_id) on delete cascade,
  foreign key (category_id, user_id) references categories(id, user_id) on delete set null (category_id));

create table goals (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  name text not null, target numeric(14,2) not null check (target > 0),
  due_on date, unique (id, user_id));

create table goal_contributions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  goal_id uuid not null, amount numeric(14,2) not null,
  created_at timestamptz not null default now(),
  foreign key (goal_id, user_id) references goals(id, user_id) on delete cascade);

create table debts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  person text not null, direction text not null check (direction in ('i_owe','owed_to_me')),
  principal numeric(14,2) not null check (principal > 0),
  due_on date, unique (id, user_id));

create table debt_payments (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  debt_id uuid not null, amount numeric(14,2) not null check (amount > 0),
  paid_on date not null default current_date,
  foreign key (debt_id, user_id) references debts(id, user_id) on delete cascade);

create table ai_insights (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users on delete cascade,
  kind text not null, title text not null, summary text not null,
  data jsonb, model text, created_at timestamptz not null default now());

create table chat_messages (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  role text not null check (role in ('user','assistant')),
  content text not null, created_at timestamptz not null default now());

-- RLS: each user sees only their own rows
alter table profiles enable row level security;
create policy own on profiles for all using (id = auth.uid()) with check (id = auth.uid());
do $$ declare t text; begin
  foreach t in array array['accounts','categories','transactions','budgets','push_tokens',
    'recurring_transactions','goals','goal_contributions','debts','debt_payments','ai_insights','chat_messages'] loop
    execute format('alter table %I enable row level security', t);
    execute format('create policy own on %I for all using (user_id = auth.uid()) with check (user_id = auth.uid())', t);
  end loop;
end $$;

create view v_account_balances with (security_invoker = true) as
select a.id, a.user_id, a.name, a.opening_balance + coalesce(sum(case
  when t.type = 'income' then t.amount
  when t.type = 'transfer' and t.to_account_id = a.id then t.amount
  else -t.amount end), 0) as balance
from accounts a left join transactions t on a.id in (t.account_id, t.to_account_id)
group by a.id;

create view v_monthly_summary with (security_invoker = true) as
select user_id, date_trunc('month', occurred_on)::date as month,
  coalesce(sum(amount) filter (where type='income'),0) as income,
  coalesce(sum(amount) filter (where type='expense'),0) as expense
from transactions group by 1,2;

create view v_category_spend with (security_invoker = true) as
select t.user_id, date_trunc('month', t.occurred_on)::date as month,
  t.category_id, c.name as category, sum(t.amount) as spent
from transactions t left join categories c on c.id = t.category_id
where t.type = 'expense' group by 1,2,3,4;

create view v_budget_status with (security_invoker = true) as
select b.id, b.user_id, c.name as category, b.monthly_limit, coalesce(s.spent,0) as spent
from budgets b join categories c on c.id = b.category_id
left join v_category_spend s on s.category_id = b.category_id
  and s.month = date_trunc('month', current_date)::date;

create function handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  insert into profiles (id) values (new.id);
  insert into categories (user_id, name, kind) values
    (new.id,'Salary','income'), (new.id,'Food','expense'),
    (new.id,'Transport','expense'), (new.id,'Bills','expense');
  return new;
end $$;
create trigger on_signup after insert on auth.users for each row execute function handle_new_user();

create function run_recurring() returns void
language plpgsql security definer set search_path = public as $$
declare r recurring_transactions;
begin
  for r in select * from recurring_transactions where active and next_run <= current_date for update skip locked loop
    insert into transactions (user_id, account_id, category_id, type, amount, note, occurred_on)
    values (r.user_id, r.account_id, r.category_id, r.type, r.amount, r.note, r.next_run);
    update recurring_transactions set next_run = (r.next_run + r.every)::date where id = r.id;
  end loop;
end $$;
revoke execute on function run_recurring() from public, anon, authenticated;

alter publication supabase_realtime add table transactions, accounts, ai_insights;
