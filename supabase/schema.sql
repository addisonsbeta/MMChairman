create table if not exists public.meeting_documents (
  user_id uuid not null references auth.users(id) on delete cascade,
  document_id text not null default 'primary',
  data jsonb not null,
  updated_at timestamptz not null default now(),
  primary key (user_id, document_id)
);

alter table public.meeting_documents enable row level security;

create policy "Users can read their own meeting documents"
on public.meeting_documents
for select
using (auth.uid() = user_id);

create policy "Users can insert their own meeting documents"
on public.meeting_documents
for insert
with check (auth.uid() = user_id);

create policy "Users can update their own meeting documents"
on public.meeting_documents
for update
using (auth.uid() = user_id)
with check (auth.uid() = user_id);

alter publication supabase_realtime add table public.meeting_documents;
