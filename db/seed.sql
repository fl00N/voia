insert into services (id, name, duration_minutes, price_pence) values
  ('1', 'trim', 30, 1500),
  ('2', 'beard', 60, 3000)
on conflict (id) do update set
  name = excluded.name,
  duration_minutes = excluded.duration_minutes,
  price_pence = excluded.price_pence;

insert into barbers (id, name) values
  ('1', 'Cian'),
  ('2', 'Alex')
on conflict (id) do update set
  name = excluded.name;
