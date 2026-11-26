import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm';

const SUPABASE_URL = "https://hedvrxfftvnumczbfytv.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_dKMI-k8h3Y1JJNFt4-KSaw_6pC10KPC";

export const supabase = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY);