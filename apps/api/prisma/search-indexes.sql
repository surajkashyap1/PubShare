CREATE EXTENSION IF NOT EXISTS pg_trgm;

CREATE INDEX IF NOT EXISTS "Listing_title_trgm_idx"
ON "Listing" USING GIN ("title" gin_trgm_ops);

CREATE INDEX IF NOT EXISTS "Listing_summary_trgm_idx"
ON "Listing" USING GIN ("summary" gin_trgm_ops);

CREATE INDEX IF NOT EXISTS "Listing_search_tsv_idx"
ON "Listing"
USING GIN (
  to_tsvector(
    'english',
    coalesce("title", '') || ' ' || coalesce("summary", '') || ' ' || coalesce("description", '')
  )
);
