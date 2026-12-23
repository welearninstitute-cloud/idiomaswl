-- Prueba de permisos, sin datos de familias. Ejecutar completa con el rol de administración.
begin;
set local statement_timeout = '8s';
set local role service_role;
do $probe$
declare
  k uuid := gen_random_uuid();
begin
  insert into public.becas_escolares(id,created_at,expires_at,payload,residencia,boletin1,notify_after)
    values(k,now(),now()+interval '1 day',repeat('x',48),'ficticio','ficticio',null);
  perform 1 from public.becas_escolares where id=k;
  if not found then raise exception 'Backend read failed'; end if;
  update public.becas_escolares set revision=gen_random_uuid() where id=k;
  if not found then raise exception 'Backend update failed'; end if;
  delete from public.becas_escolares where id=k;
  if not found then raise exception 'Backend delete failed'; end if;
end
$probe$;
reset role;
do $deny$
declare
  r text;
  t regclass := 'public.becas_escolares'::regclass;
begin
  foreach r in array array['anon','authenticated'] loop
    if has_table_privilege(r,t,'SELECT,INSERT,UPDATE,DELETE,TRUNCATE,REFERENCES,TRIGGER')
       or has_any_column_privilege(r,t,'SELECT,INSERT,UPDATE,REFERENCES') then
      raise exception 'Unexpected privilege for %',r;
    end if;
    execute format('set local role %I',r);
    begin
      perform payload,residencia,boletin1,boletin2 from public.becas_escolares where false;
      raise exception 'Unexpected read for %',r;
    exception when insufficient_privilege then null;
    end;
    reset role;
  end loop;
end
$deny$;
rollback;
select relrowsecurity and relforcerowsecurity as rls,
       (select count(*) from pg_policy where polrelid=c.oid) as policies,
       (select count(*) from pg_publication_tables where schemaname='public' and tablename='becas_escolares') as replicas,
       (select count(*) from public.becas_escolares) as rows_now,
       pg_size_pretty(pg_total_relation_size(c.oid)) as footprint
from pg_class c where c.oid='public.becas_escolares'::regclass;
