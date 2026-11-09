-- ============================================================================
-- Iraq Law — schéma juridique (législation fédérale + Kurdistan)
-- À appliquer via Lovable (le AGENTS.md interdit les migrations manuelles).
-- ============================================================================

-- Extensions (schéma `extensions`, convention Supabase)
create extension if not exists vector  with schema extensions;
create extension if not exists pg_trgm with schema extensions;

-- Types
create type public.legal_jurisdiction as enum ('federal', 'krg');
create type public.legal_status       as enum ('in_force', 'amended', 'repealed');

-- Trigger updated_at
create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- ---------------------------------------------------------------------------
-- legal_documents : une ligne par version linguistique d'un texte officiel
-- ---------------------------------------------------------------------------
create table public.legal_documents (
  id                 uuid primary key default gen_random_uuid(),
  jurisdiction       public.legal_jurisdiction not null,
  doc_type           text not null
                       check (doc_type in ('constitution','law','decree','regulation',
                                           'instruction','decision','court_decision','other')),
  number             text,
  year               smallint check (year between 1800 and 2100),
  title_ar           text,
  title_ckb          text,
  title_en           text,
  gazette_issue      text,
  gazette_date       date,
  status             public.legal_status not null default 'in_force',
  -- NULL = statut jamais vérifié ; l'UI doit alors afficher un avertissement.
  status_verified_at timestamptz,
  source_url         text,
  license_note       text,
  sha256             text not null,
  language           text not null check (language in ('ar','ckb','kmr','en')),
  created_at         timestamptz not null default now(),
  updated_at         timestamptz not null default now(),
  constraint legal_documents_sha256_key unique (sha256),
  constraint legal_documents_has_title
    check (title_ar is not null or title_ckb is not null or title_en is not null)
);
grant select on public.legal_documents to anon, authenticated;
grant all on public.legal_documents to service_role;

-- ---------------------------------------------------------------------------
-- legal_articles
-- ---------------------------------------------------------------------------
create table public.legal_articles (
  id              uuid primary key default gen_random_uuid(),
  document_id     uuid not null references public.legal_documents(id) on delete cascade,
  sort_order      integer not null check (sort_order >= 0),
  article_no      text not null,            -- « 12 », « 12 مكرر », « 12 مكرر أ »
  heading         text,                     -- chapitre / section en vigueur
  text            text not null,            -- texte d'affichage
  text_normalized text not null,            -- produit par normalizeForSearch()
  embedding       extensions.vector(1024),  -- rempli plus tard (RAG) ; NULL accepté
  applies_in_krg  boolean not null default true,
  created_at      timestamptz not null default now(),
  constraint legal_articles_doc_sort_key unique (document_id, sort_order)
);
grant select on public.legal_articles to anon, authenticated;
grant all on public.legal_articles to service_role;

-- ---------------------------------------------------------------------------
-- legal_amendments
-- ---------------------------------------------------------------------------
create table public.legal_amendments (
  id                     uuid primary key default gen_random_uuid(),
  document_id            uuid not null references public.legal_documents(id) on delete cascade,
  amended_by_document_id uuid not null references public.legal_documents(id) on delete cascade,
  article_no             text,              -- NULL = le texte entier
  note                   text,
  created_at             timestamptz not null default now(),
  constraint legal_amendments_not_self check (document_id <> amended_by_document_id)
);
grant select on public.legal_amendments to anon, authenticated;
grant all on public.legal_amendments to service_role;

-- ---------------------------------------------------------------------------
-- Index (pas de HNSW tant qu'aucun embedding n'est chargé)
-- ---------------------------------------------------------------------------
create index legal_articles_text_trgm_idx
  on public.legal_articles using gin (text_normalized extensions.gin_trgm_ops);
create index legal_articles_document_idx   on public.legal_articles (document_id);
create index legal_articles_article_no_idx on public.legal_articles (document_id, article_no);
create index legal_documents_lookup_idx    on public.legal_documents (jurisdiction, doc_type, year, number);
create index legal_amendments_document_idx on public.legal_amendments (document_id);
create index legal_amendments_by_idx       on public.legal_amendments (amended_by_document_id);

create trigger legal_documents_set_updated_at
  before update on public.legal_documents
  for each row execute function public.set_updated_at();

-- ---------------------------------------------------------------------------
-- RLS : lecture publique, aucune écriture côté client
-- ---------------------------------------------------------------------------
alter table public.legal_documents  enable row level security;
alter table public.legal_articles   enable row level security;
alter table public.legal_amendments enable row level security;

create policy "public read legal_documents"  on public.legal_documents
  for select to anon, authenticated using (true);
create policy "public read legal_articles"   on public.legal_articles
  for select to anon, authenticated using (true);
create policy "public read legal_amendments" on public.legal_amendments
  for select to anon, authenticated using (true);

-- Défense en profondeur : même sans policy, on retire les privilèges d'écriture.
revoke insert, update, delete, truncate
  on public.legal_documents, public.legal_articles, public.legal_amendments
  from anon, authenticated;

-- ---------------------------------------------------------------------------
-- Recherche par trigrammes. `q` DOIT être normalisé par normalizeForSearch()
-- côté serveur avant l'appel. SECURITY INVOKER : la RLS s'applique.
-- ---------------------------------------------------------------------------
create or replace function public.search_legal_articles(
  q              text,
  p_jurisdiction public.legal_jurisdiction default null,
  p_limit        integer default 20
)
returns table (
  article_id     uuid,
  document_id    uuid,
  article_no     text,
  heading        text,
  article_text   text,
  jurisdiction   public.legal_jurisdiction,
  doc_type       text,
  doc_number     text,
  doc_year       smallint,
  title_ar       text,
  title_ckb      text,
  title_en       text,
  doc_status     public.legal_status,
  status_verified_at timestamptz,
  applies_in_krg boolean,
  score          real
)
language sql
stable
security invoker
set search_path = public, extensions
as $$
  select a.id, d.id, a.article_no, a.heading, a.text,
         d.jurisdiction, d.doc_type, d.number, d.year,
         d.title_ar, d.title_ckb, d.title_en,
         d.status, d.status_verified_at, a.applies_in_krg,
         word_similarity(q, a.text_normalized) as score
  from public.legal_articles a
  join public.legal_documents d on d.id = a.document_id
  where (p_jurisdiction is null or d.jurisdiction = p_jurisdiction)
    and q <% a.text_normalized
  order by score desc, d.year desc nulls last, a.sort_order
  limit least(greatest(p_limit, 1), 50);
$$;

grant execute on function public.search_legal_articles(text, public.legal_jurisdiction, integer)
  to anon, authenticated;