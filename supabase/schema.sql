-- MunicipIA · esquema minim
--
-- Principi: no s'allotgen documents. No hi ha cap columna binaria ni cap
-- objecte a Storage. D'un document es guarda el hash (per deduplicar i
-- verificar), les metadades i el text extret, que es el que fa possible la
-- cerca. L'original viu al portal de l'ajuntament i sempre s'enllaca.

create extension if not exists pgcrypto;
create extension if not exists vector;
create extension if not exists pg_trgm;
create extension if not exists unaccent;

-- Directori de municipis (font: dades obertes de la Generalitat)

create table if not exists public.municipi (
  ine            text primary key check (ine ~ '^[0-9]{5}$'),
  nom            text not null,
  comarca        text not null,
  provincia      text not null,
  poblacio       integer,
  any_poblacio   integer,
  codi_postal    text,
  gentilici      text,
  partit_judicial text,
  web            text,
  correu         text,
  lat            double precision,
  lon            double precision,
  actualitzat_at timestamptz not null default now()
);

create index if not exists municipi_comarca_idx on public.municipi (comarca);
create index if not exists municipi_nom_trgm_idx on public.municipi using gin (nom gin_trgm_ops);

-- Un municipi pot tenir mes d'un portal (transparencia, tauler, seu...).
-- `plataforma` es la clau per escriure un scraper per plantilla i no per poble.

create table if not exists public.font (
  id           bigserial primary key,
  ine          text not null references public.municipi (ine) on delete cascade,
  plataforma   text not null,
  url_base     text not null,
  actiu        boolean not null default true,
  descobert_at timestamptz not null default now(),
  unique (ine, url_base)
);

create index if not exists font_plataforma_idx on public.font (plataforma);

-- Un document = un PDF o una pagina publicada. `hash_sha256` es el que evita
-- tornar a descarregar i tornar a fer OCR d'allo que no ha canviat.

create table if not exists public.document (
  id               bigserial primary key,
  ine              text not null references public.municipi (ine) on delete cascade,
  font_id          bigint references public.font (id) on delete set null,
  url              text not null unique,
  url_final        text,
  titol            text,
  tipus            text,
  data_publicacio  date,
  hash_sha256      text not null,
  bytes            bigint,
  pagines          integer,
  te_text_natiu    boolean,
  ocr_fet          boolean not null default false,
  pipeline_version text,
  estat            text not null default 'pendent'
                   check (estat in ('pendent', 'descarregat', 'extraient', 'extret', 'error', 'fora_index')),
  error            text,
  vist_at          timestamptz not null default now(),
  extret_at        timestamptz,
  created_at       timestamptz not null default now(),
  updated_at       timestamptz not null default now()
);

create index if not exists document_ine_idx on public.document (ine);
create index if not exists document_estat_idx on public.document (estat);
create index if not exists document_hash_idx on public.document (hash_sha256);
create index if not exists document_titol_trgm_idx on public.document using gin (titol gin_trgm_ops);

-- El text extret. Substitueix el PDF per a la cerca i perque un agent el pugui
-- llegir, sense redistribuir el document original.
--
-- Nota sobre catala: es fa servir la configuracio 'simple' perque existeixi
-- igual a qualsevol Postgres. Si la instancia te el stemmer catala, canvia
-- 'simple' per la configuracio corresponent i regenera la columna.

create table if not exists public.document_text (
  document_id bigint primary key references public.document (id) on delete cascade,
  markdown    text not null,
  caracters   integer generated always as (length(markdown)) stored,
  tsv         tsvector generated always as (to_tsvector('simple', markdown)) stored,
  created_at  timestamptz not null default now()
);

create index if not exists document_text_tsv_idx on public.document_text using gin (tsv);

-- Trossos per a la cerca semantica. La dimensio (384) correspon al model
-- d'embeddings triat; si el canvies, cal recrear la columna i l'index.

create table if not exists public.document_chunk (
  id          bigint generated always as identity primary key,
  document_id bigint not null references public.document (id) on delete cascade,
  ordre       integer not null,
  text        text not null,
  tokens      integer,
  embedding   vector(384),
  unique (document_id, ordre)
);

create index if not exists document_chunk_embedding_idx
  on public.document_chunk using hnsw (embedding vector_cosine_ops);

-- Registre de cada passada d'ingesta.

create table if not exists public.ingest_run (
  id                     bigserial primary key,
  font_id                bigint references public.font (id) on delete set null,
  iniciat_at             timestamptz not null default now(),
  acabat_at              timestamptz,
  documents_nous         integer not null default 0,
  documents_actualitzats integer not null default 0,
  errors                 integer not null default 0,
  notes                  text
);

-- RLS: lectura publica de les dades, escriptura nomes amb service_role.

alter table public.municipi enable row level security;
alter table public.font enable row level security;
alter table public.document enable row level security;
alter table public.document_text enable row level security;
alter table public.document_chunk enable row level security;
alter table public.ingest_run enable row level security;

drop policy if exists municipi_lectura on public.municipi;
create policy municipi_lectura on public.municipi for select using (true);

drop policy if exists font_lectura on public.font;
create policy font_lectura on public.font for select using (true);

drop policy if exists document_lectura on public.document;
create policy document_lectura on public.document for select using (estat <> 'fora_index');

drop policy if exists document_text_lectura on public.document_text;
create policy document_text_lectura on public.document_text for select using (true);

-- document_chunk i ingest_run queden sense politica: nomes service_role hi
-- accedeix. La cerca semantica s'exposara amb una funcio security definer que
-- retorni nomes els fragments, no la taula sencera.

