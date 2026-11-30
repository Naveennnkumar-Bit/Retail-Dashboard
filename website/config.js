/* GO DESi | Retail P&L — website configuration.
   Fill these two values to run the dashboard on Supabase (login + live data):
     supabaseUrl     : Supabase Dashboard -> Project Settings -> API -> Project URL
     supabaseAnonKey : same page -> "anon / public" key (this key is safe to publish;
                       the service key must NEVER go here)
   Leave both empty to run from the static files in data/ with no login. */
window.GD_CONFIG = {
  /* Only these signed-in users see the Upload files page and the Monthly update
     card. Everyone else gets a read-only dashboard. Empty list = everyone. */
  masterEmails: ["naveennnkumar.03@gmail.com"],
  supabaseUrl: "https://hiprfpgszrwwmpbgcpnm.supabase.co",
  supabaseAnonKey: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImhpcHJmcGdzenJ3d21wYmdjcG5tIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTYwMTc2MjksImV4cCI6MjExMTU5MzYyOX0.iGZCsEXT8_bnlcrx0iet-YRms70mha2AehT2BUM5AtY",
};