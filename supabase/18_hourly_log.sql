-- Apply after 01 through 17. Rejouable.
-- Saisie opérateur heure par heure (page /operateur et APK « QOS Opérateur »).
-- Chaque élément : {slot, good_qty, startup_rejects, production_rejects, stops:{champ_min:minutes}, note, saved_at}.
-- Les totaux du relevé (quantités, rebuts, pertes) restent les colonnes existantes,
-- égales à la somme des heures : les calculs SQL, vues et exports ne changent pas.
begin;

alter table public.production_records
  add column if not exists hourly_log jsonb not null default '[]'::jsonb;

alter table public.production_records drop constraint if exists production_records_hourly_log_shape;
alter table public.production_records add constraint production_records_hourly_log_shape check (
  jsonb_typeof(hourly_log) = 'array' and jsonb_array_length(hourly_log) <= 24
);

comment on column public.production_records.hourly_log is
  'Saisie horaire opérateur. Vide pour les relevés saisis par poste. Les totaux du relevé sont la somme des heures.';

commit;
notify pgrst, 'reload schema';
