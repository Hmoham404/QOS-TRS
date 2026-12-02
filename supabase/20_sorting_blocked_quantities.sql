-- Apply after 01 through 19. Rejouable.
-- Tri uniquement : nombre MOD, quantité bonne après tri et quantité rebut.
-- Production : quantité bloquée (information qualité, hors calcul OEE/DLE).
-- Colonnes facultatives (NULL pour la production et les anciens relevés de tri).
-- Elles ne modifient ni le prédicat « tri » de 17_independent_production_sorting.sql
-- ni les calculs OEE/DLE.
begin;

alter table public.production_records
  add column if not exists sorting_operators integer,
  add column if not exists sorting_good_qty integer,
  add column if not exists sorting_rejects integer,
  add column if not exists blocked_qty integer;

alter table public.production_records drop constraint if exists production_records_sorting_quantities;
alter table public.production_records add constraint production_records_sorting_quantities check (
  (sorting_operators is null or sorting_operators between 0 and 100000)
  and (sorting_good_qty is null or sorting_good_qty between 0 and 100000000)
  and (sorting_rejects is null or sorting_rejects between 0 and 100000000)
  and (blocked_qty is null or blocked_qty between 0 and 100000000)
);

comment on column public.production_records.sorting_operators is 'Tri uniquement : nombre MOD.';
comment on column public.production_records.sorting_good_qty is 'Tri uniquement : quantité bonne après tri.';
comment on column public.production_records.sorting_rejects is 'Tri uniquement : quantité rebut.';
comment on column public.production_records.blocked_qty is 'Production : quantité bloquée.';

commit;
notify pgrst, 'reload schema';
