-- 1.12.2026: rezerwacje bezpłatnej konsultacji (jakubchodakowski.com/konsultacja, projekt Przemiana).
-- Jeden wiersz = jeden umówiony termin. Zapis tylko z serwera (klucz serwisowy), bez publicznego dostępu.
create table if not exists public.jc_konsultacje (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  start timestamptz not null,
  status text not null default 'umowione',
  imie text not null,
  telefon text not null,
  email text not null,
  firma text not null,
  czas text not null,
  pakiet text not null,
  zgoda_telefon boolean not null default false,
  zrodlo text
);

-- Jeden umówiony termin na jedną godzinę (drugi zapis na ten sam termin = błąd 23505).
create unique index if not exists jc_konsultacje_start_umowione on public.jc_konsultacje (start) where status = 'umowione';

alter table public.jc_konsultacje enable row level security;

-- 1.12.2026 wieczorem, wersja 2 formularza (imię, nazwa firmy, termin, e-mail, telefon). Tabela BEZ zmian:
--   firma  = nazwa firmy,
--   czas   = pusty tekst (pole „co chcesz omówić” usunięte 1.12),
--   pakiet = „Opisz swoje doświadczenie z AI”, pusty tekst przy zapisie, uzupełniany po rezerwacji (PATCH),
--   status = 'odwolane' zwalnia termin i pozwala tej osobie umówić się ponownie.
