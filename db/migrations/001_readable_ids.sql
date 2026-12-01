alter table appointments
  drop constraint appointments_service_id_fkey,
  add constraint appointments_service_id_fkey
    foreign key (service_id) references services (id) on update cascade;

alter table appointments
  drop constraint appointments_barber_id_fkey,
  add constraint appointments_barber_id_fkey
    foreign key (barber_id) references barbers (id) on update cascade;

update services set id = 'trim' where id = '1';

update services set id = 'beard' where id = '2';

update barbers set id = 'cian' where id = '1';

update barbers set id = 'alex' where id = '2';
