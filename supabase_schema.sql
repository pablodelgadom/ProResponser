-- Create a table for public profiles link to auth.users
create table profiles (
  id uuid references auth.users not null primary key,
  email text,
  business_name text,
  full_name text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Set up Row Level Security (RLS) for profiles
alter table profiles enable row level security;

create policy "Public profiles are viewable by everyone."
  on profiles for select
  using ( true );

create policy "Users can insert their own profile."
  on profiles for insert
  with check ( auth.uid() = id );

create policy "Users can update own profile."
  on profiles for update
  using ( auth.uid() = id );

-- Create a table for subscriptions
create table subscriptions (
  id uuid not null default uuid_generate_v4() primary key,
  user_id uuid references auth.users not null unique,
  status text not null default 'free', -- 'free', 'premium', 'cancelled'
  plan_type text, -- 'monthly', 'yearly'
  current_period_end timestamp with time zone,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Set up RLS for subscriptions
alter table subscriptions enable row level security;

create policy "Users can view own subscription data."
  on subscriptions for select
  using ( auth.uid() = user_id );

create policy "Service role can manage all subscriptions."
  on subscriptions for all
  using ( true );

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

-- Trigger to call the function on new user creation
create or replace trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();
