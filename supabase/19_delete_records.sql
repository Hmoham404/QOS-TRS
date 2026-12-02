-- Apply after 01 through 18. Rejouable.
-- Autorise la suppression d'un relevé depuis l'historique (bouton Supprimer, avec confirmation
-- et annulation possible dans l'interface). Seuls les relevés sont concernés : presses et
-- articles restent non supprimables (archivage). Attention : comme la modification, la
-- suppression est ouverte à toute personne disposant du lien et de la clé publique.
begin;

grant delete on public.production_records to anon, authenticated;

drop policy if exists qos_public_delete_records on public.production_records;
create policy qos_public_delete_records on public.production_records
  for delete to anon, authenticated using (true);

commit;
notify pgrst, 'reload schema';
