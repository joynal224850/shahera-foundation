alter table public.donations
  add column if not exists donor_name text,
  add column if not exists donor_phone text,
  add column if not exists donor_address text,
  add column if not exists donor_type text,
  add column if not exists payment_method text,
  add column if not exists transaction_reference text;

alter table public.expenses
  add column if not exists paid_to_name text,
  add column if not exists paid_to_phone text,
  add column if not exists paid_to_address text,
  add column if not exists payment_method text,
  add column if not exists transaction_reference text,
  add column if not exists receipt_reference text;

comment on column public.donations.donor_name is 'Name of person or organization providing the donation; admin-only record.';
comment on column public.donations.donor_phone is 'Donor contact number; private admin-only record.';
comment on column public.donations.donor_address is 'Donor area/address; private admin-only record.';
comment on column public.expenses.paid_to_name is 'Person or vendor who received the expense payment; admin-only record.';
comment on column public.expenses.paid_to_phone is 'Payee/vendor contact number; private admin-only record.';
