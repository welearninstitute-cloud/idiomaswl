-- Instalar con autorización del responsable. La tabla no abre la convocatoria.
-- Una sola fila contiene el expediente, sus adjuntos y el estado de notificación.
begin;
create table public.becas_escolares (
  id uuid primary key,
  created_at timestamptz not null,
  expires_at timestamptz not null,
  revision uuid not null default gen_random_uuid(),
  payload text not null check (octet_length(payload) between 40 and 131072),
  residencia text not null,
  boletin1 text not null,
  boletin2 text,
  notification text not null default 'pending'
    check (notification in ('pending', 'sent', 'delivered', 'bounced', 'failed', 'complained')),
  resend_id text unique check (resend_id ~ '^[A-Za-z0-9_-]{1,128}$'),
  notify_accepted_at timestamptz,
  notify_checked_at timestamptz,
  notify_after timestamptz default now(),
  check ((resend_id is null) = (notify_accepted_at is null)),
  check (notification <> 'pending' or resend_id is null),
  check (notification in ('pending', 'failed') or resend_id is not null),
  check (notification in ('pending', 'sent', 'delivered') or notify_after is null),
  check (expires_at > created_at and expires_at <= created_at + interval '2160 hours'),
  check (octet_length(residencia) + octet_length(boletin1) + coalesce(octet_length(boletin2), 0) <= 5333600)
);
alter table public.becas_escolares enable row level security;
alter table public.becas_escolares force row level security;
revoke all on public.becas_escolares from public, anon, authenticated, service_role;
grant select, insert, update, delete on public.becas_escolares to service_role;
create index becas_by_expiration on public.becas_escolares(expires_at);
create index becas_notification_queue on public.becas_escolares(notify_after) where notify_after is not null;
-- Abort before exposing a new table if inherited privileges differ from the expected grants.
do $guard$
declare
  t regclass := 'public.becas_escolares'::regclass;
  r text;
begin
  foreach r in array array['anon','authenticated'] loop
    if has_table_privilege(r,t,'SELECT,INSERT,UPDATE,DELETE,TRUNCATE,REFERENCES,TRIGGER')
       or has_any_column_privilege(r,t,'SELECT,INSERT,UPDATE,REFERENCES') then
      raise exception 'Unexpected scholarship access for %',r;
    end if;
  end loop;
  if not exists (select 1 from pg_roles where rolname='service_role' and rolbypassrls)
     or has_table_privilege('service_role',t,'TRUNCATE,REFERENCES,TRIGGER')
     or exists (select 1 from pg_publication_tables where schemaname='public' and tablename='becas_escolares') then
    raise exception 'Unexpected scholarship backend privileges or replication';
  end if;
end
$guard$;
commit;
