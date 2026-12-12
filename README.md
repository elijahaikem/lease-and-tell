# Lease & Tell - deployable site

Static site (index.html + data.js + config.js) with Supabase as the review database.
Free hosting plan: GitHub Pages with custom domain leaseandtell.me.

## Go-live steps
1. Supabase (free): create project at supabase.com, run supabase-schema.sql in the SQL editor,
   copy Project URL + anon public key into config.js.
2. GitHub: create repo "lease-and-tell" under elijahaikem, push these files, enable GitHub Pages
   (Settings > Pages > deploy from main branch), set custom domain leaseandtell.me.
3. Namecheap DNS for leaseandtell.me: A records to GitHub Pages IPs
   (185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153) and
   CNAME www -> elijahaikem.github.io. Add CNAME file with leaseandtell.me to repo.
4. Verify https://leaseandtell.me loads, post a test review, confirm it persists, delete test review in Supabase.
5. Post on Sidechat.

## Moderation
Reviews table has status column (published/flagged/removed). To remove a review, set status='removed'
in Supabase Table Editor. RLS allows public read of published rows and anonymous inserts only.
