create table if not exists categories (
  id bigserial primary key,
  slug text unique not null,
  name text not null,
  description text,
  created_at timestamptz default now()
);

create table if not exists blogs (
  id bigserial primary key,
  slug text unique not null,
  title text not null,
  excerpt text,
  tag text,
  read_time text,
  published_date date,
  image_url text,
  content jsonb not null default '[]'::jsonb,
  created_at timestamptz default now()
);

create table if not exists category_cards (
  id bigserial primary key,
  category_id bigint not null references categories(id) on delete cascade,
  title text not null,
  file_name text,
  main_code text,
  image_url text,
  created_at timestamptz default now()
);

alter table categories enable row level security;
alter table blogs enable row level security;
alter table category_cards enable row level security;

drop policy if exists "public read categories" on categories;
drop policy if exists "public read blogs" on blogs;
drop policy if exists "public read cards" on category_cards;
drop policy if exists "public insert blogs" on blogs;
drop policy if exists "public insert cards" on category_cards;

create policy "public read categories" on categories for select using (true);
create policy "public read blogs" on blogs for select using (true);
create policy "public read cards" on category_cards for select using (true);
create policy "public insert blogs" on blogs for insert with check (true);
create policy "public insert cards" on category_cards for insert with check (true);

insert into categories (slug, name, description) values
('hero-sections','Hero Sections','Bold landing hero layouts for storefront homepages.'),
('carousels','Carousels','Scrollable product and promo sliders for engagement.'),
('headers','Headers','Navigation and announcement header section designs.'),
('grids','Grids','Clean product and feature grid presentation blocks.'),
('gallery','Gallery','Image-rich gallery sections for storytelling and brand.')
on conflict (slug) do nothing;
