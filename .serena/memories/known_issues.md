# Known Issues & Production Notes
- Default persistence uses atomic local JSON store (.aetheria-data/db.json) with scrypt password hashing and HMAC-signed HTTP-only cookies so the platform works immediately offline; Supabase PostgreSQL migrations + RLS policies are ready at supabase/migrations/ when cloud credentials are added to .env.local.
- Graphify SQL AST plugin (tree_sitter_sql) is optional and not installed locally; all TS/TSX/Python modules are fully indexed in graphify-out/.
- Lumi AI uses verified deterministic calculations locally by default and supports optional external provider config via .env.example.
