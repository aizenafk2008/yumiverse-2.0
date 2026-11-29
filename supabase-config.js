import { createClient } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm";

const supabaseUrl = "https://dvmhqjbnnrwteswlikbe.supabase.co";

const supabasePublishableKey = "sb_publishable_cfDPIpBgqR9sg2lwBgHUtw_Z45h6zQU";

export const supabase = createClient(
  supabaseUrl,
  supabasePublishableKey
);