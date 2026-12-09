-- Apply after 01 through 20. Rejouable. No historical totals are changed.
begin;
alter table public.production_records add column if not exists sorting_labor jsonb;

create or replace function public.qos_sorting_labor_valid(groups jsonb, operators integer, hours numeric)
returns boolean language plpgsql immutable set search_path = public as $$
declare g jsonb; n numeric; h numeric; total_n numeric := 0; total_h numeric := 0;
begin
  if groups is null then return true; end if;
  if jsonb_typeof(groups) <> 'array' then return false; end if;
  if jsonb_array_length(groups) < 1 or jsonb_array_length(groups) > 100 then return false; end if;
  for g in select * from jsonb_array_elements(groups) loop
    if jsonb_typeof(g) <> 'object' or jsonb_typeof(g->'operators') is distinct from 'number'
      or jsonb_typeof(g->'hours') is distinct from 'number' then return false; end if;
    n := (g->>'operators')::numeric; h := (g->>'hours')::numeric;
    if n < 1 or n > 100000 or n <> trunc(n) or h <= 0 or h > 24 then return false; end if;
    total_n := total_n + n; total_h := total_h + n * h;
  end loop;
  return operators is not null and hours is not null and total_n = operators and abs(total_h - hours) <= 0.000001;
end;
$$;
alter table public.production_records drop constraint if exists production_records_sorting_labor;
alter table public.production_records add constraint production_records_sorting_labor
  check (public.qos_sorting_labor_valid(sorting_labor, sorting_operators, sorting_hours));
comment on column public.production_records.sorting_labor is 'Groupes du tri : operators × hours. Totaux dans sorting_operators et sorting_hours.';
commit;
notify pgrst, 'reload schema';
