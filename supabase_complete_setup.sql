-- [PART 1] TABLES & SCHEMA

-- 1. PROFILES (Updated with settings columns)
create table if not exists profiles (
  id uuid references auth.users not null primary key,
  email text,
  business_name text,
  full_name text,
  -- New Settings Fields
  default_business_type text,
  default_tone text,
  default_language text default 'Español',
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 2. SUBSCRIPTIONS
create table if not exists subscriptions (
  id uuid not null default uuid_generate_v4() primary key,
  user_id uuid references auth.users not null unique,
  status text not null default 'free',
  plan_type text,
  current_period_end timestamp with time zone,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 3. RESPONSES (History)
create table if not exists responses (
  id uuid not null default uuid_generate_v4() primary key,
  user_id uuid references auth.users not null,
  original_message text,
  generated_response text not null,
  business_type text,
  channel text,
  goal text,
  tone text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- [PART 2] ROW LEVEL SECURITY (RLS)

-- Profiles RLS
alter table profiles enable row level security;
create policy "Public profiles are viewable by everyone." on profiles for select using ( true );
create policy "Users can insert their own profile." on profiles for insert with check ( auth.uid() = id );
create policy "Users can update own profile." on profiles for update using ( auth.uid() = id );

-- Subscriptions RLS
alter table subscriptions enable row level security;
create policy "Users can view own subscription data." on subscriptions for select using ( auth.uid() = user_id );
create policy "Service role can manage all subscriptions." on subscriptions for all using ( true );

-- Responses RLS
alter table responses enable row level security;
create policy "Users can view their own responses." on responses for select using ( auth.uid() = user_id );
create policy "Users can insert their own responses." on responses for insert with check ( auth.uid() = user_id );


-- [PART 3] AUTOMATION (Triggers)

-- Function to handle new user signup
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, email, full_name)
  values (new.id, new.email, new.raw_user_meta_data->>'full_name');
  
  insert into public.subscriptions (user_id, status)
  values (new.id, 'free');
  
  return new;
end;
$$ language plpgsql security definer;

-- Trigger logic
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();
