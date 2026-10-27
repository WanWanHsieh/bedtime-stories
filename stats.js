// Anonymous reader counter shown under the shelf. Uses K線研究室's Supabase project (the free
// plan allows no more projects); this site only touches bedtime_visits / bedtime_presence through
// the bedtime_ping() function. The key is the public "publishable" key, meant for browsers —
// the tables are locked by RLS, so it can only call that function.
const STATS = {
  url: 'https://whvatigfoswaimjayjpa.supabase.co',
  key: 'sb_publishable_Rut17SN06IiZ_PpPGTESHA_ZBdOUg2n',
};
