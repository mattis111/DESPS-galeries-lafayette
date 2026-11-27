// Paramètres de connexion à votre projet Supabase.
// Supabase > Project Settings > API : copiez « Project URL » et la clé « anon public ».
// La clé « anon » est faite pour être publique : la sécurité est assurée par les règles
// RLS du fichier supabase/schema.sql. Ne mettez JAMAIS ici la clé « service_role ».
//
// Laissez vide pour voir l'application en mode démonstration.
window.APP_CONFIG = {
  SUPABASE_URL: '',        // ex. 'https://abcdefghijkl.supabase.co'
  SUPABASE_ANON_KEY: ''    // ex. 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9....'
};
