-- Wishlist triggers: maintain `wishlist_items.current_amount`
-- and optionally prevent contributions after purchase/cancel.

begin;

create or replace function public.prevent_contribution_when_closed()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  item_status text;
begin
  select wi.status into item_status
  from public.wishlist_items wi
  where wi.id = new.item_id;

  if item_status is null then
    raise exception 'wishlist item not found';
  end if;

  if item_status in ('purchased', 'canceled') then
    raise exception 'cannot contribute to an item with status %', item_status;
  end if;

  return new;
end;
$$;

drop trigger if exists wishlist_contributions_prevent_closed on public.wishlist_contributions;
create trigger wishlist_contributions_prevent_closed
before insert on public.wishlist_contributions
for each row execute function public.prevent_contribution_when_closed();

create or replace function public.recompute_wishlist_item_current_amount(target_item_id uuid)
returns void
language sql
security definer
set search_path = public
as $$
  update public.wishlist_items wi
  set current_amount = coalesce((
    select sum(wc.amount)
    from public.wishlist_contributions wc
    where wc.item_id = target_item_id
  ), 0)
  where wi.id = target_item_id;
$$;

create or replace function public.wishlist_contributions_after_change()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if (tg_op = 'INSERT') then
    perform public.recompute_wishlist_item_current_amount(new.item_id);
    return new;
  elsif (tg_op = 'UPDATE') then
    if new.item_id <> old.item_id then
      perform public.recompute_wishlist_item_current_amount(old.item_id);
    end if;
    perform public.recompute_wishlist_item_current_amount(new.item_id);
    return new;
  elsif (tg_op = 'DELETE') then
    perform public.recompute_wishlist_item_current_amount(old.item_id);
    return old;
  end if;

  return null;
end;
$$;

drop trigger if exists wishlist_contributions_after_change on public.wishlist_contributions;
create trigger wishlist_contributions_after_change
after insert or update or delete on public.wishlist_contributions
for each row execute function public.wishlist_contributions_after_change();

commit;

