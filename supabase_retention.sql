-- Create responses table
create table responses (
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

-- Enable RLS for responses
alter table responses enable row level security;

create policy "Users can view their own responses."
  on responses for select
  using ( auth.uid() = user_id );

create policy "Users can insert their own responses."
  on responses for insert
  with check ( auth.uid() = user_id );

-- Update profiles table with default settings
alter table profiles 
add column default_business_type text,
add column default_tone text,
add column default_language text default 'Español';
