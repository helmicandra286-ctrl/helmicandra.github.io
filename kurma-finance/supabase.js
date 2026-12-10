import { createClient } from
  'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm';

// Project URL
const SUPABASE_URL = 'https://jpoqlvijnbjbnktjdpng.supabase.co';

// Publishable Key
const SUPABASE_KEY = 'sb_publishable_qNBSM1gPbI8BoHpZ_asfig_e_o7RcSk';

// Koneksi database
export const supabase = createClient(
  SUPABASE_URL,
  SUPABASE_KEY
);

console.log('KURMA FINANCE: Supabase siap dihubungkan');