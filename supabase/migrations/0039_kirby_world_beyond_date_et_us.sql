-- Met à jour Kirby and the World Beyond (Nintendo Switch 2) suite à l'annonce officielle de sa date
-- de sortie mondiale au 4 mars 2027 (JAP, US, PAL) et à l'ajout de la sortie physique américaine.
-- Idempotent : ne touche pas aux jaquettes ni aux champs verrouillés.

with jeu as (
  select g.id
  from public.games g
  join public.consoles c on c.id = g.console_id
  where c.slug = 'switch-2'
    and g.slug = 'kirby-and-the-world-beyond'
)
insert into public.releases (game_id, region, sortie, titre, date_sortie, precision_date, editeur)
select id, 'US'::public.region, true, 'Kirby and the World Beyond', '2027-03-04', 'jour'::public.precision_date, 'Nintendo'
from jeu
on conflict (game_id, region) do update
set sortie = true,
    titre = coalesce(public.releases.titre, excluded.titre),
    date_sortie = case
      when 'date_sortie' = any(public.releases.verrous) then public.releases.date_sortie
      else excluded.date_sortie
    end,
    precision_date = case
      when 'date_sortie' = any(public.releases.verrous) then public.releases.precision_date
      else excluded.precision_date
    end,
    editeur = coalesce(public.releases.editeur, excluded.editeur),
    updated_at = now();

update public.releases r
set date_sortie = '2027-03-04',
    precision_date = 'jour'::public.precision_date,
    updated_at = now()
from public.games g
join public.consoles c on c.id = g.console_id
where r.game_id = g.id
  and c.slug = 'switch-2'
  and g.slug = 'kirby-and-the-world-beyond'
  and r.region in ('JAP', 'PAL')
  and not ('date_sortie' = any(r.verrous));
