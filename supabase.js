// Supabase Configuration
// You must replace these with your actual Supabase URL and Anon Key
const SUPABASE_URL = 'https://your-project-url.supabase.co'; // Must be a valid URL format
const SUPABASE_ANON_KEY = 'YOUR_SUPABASE_ANON_KEY';

// Initialize the Supabase Client (requires the CDN script to be loaded first)
// <script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2"></script>
let supabaseClient;
try {
    if (SUPABASE_URL && !SUPABASE_URL.includes('your-project-url')) {
        supabaseClient = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
    } else {
        console.warn("Supabase credentials not set. Falling back to local storage auth.");
    }
} catch (e) {
    console.warn("Supabase client not initialized:", e.message);
}

// Helper function to get the current session
async function getCurrentSession() {
    if (typeof supabaseClient === 'undefined' || !supabaseClient) return null;
    const { data, error } = await supabaseClient.auth.getSession();
    if (error) {
        console.error('Error getting session:', error);
        return null;
    }
    return data.session;
}

// Helper function to get the current user profile (with role)
async function getCurrentProfile() {
    if (typeof supabaseClient === 'undefined' || !supabaseClient) return null;
    const session = await getCurrentSession();
    if (!session) return null;

    const { data: profile, error } = await supabaseClient
        .from('profiles')
        .select('*')
        .eq('id', session.user.id)
        .single();

    if (error) {
        console.error('Error fetching profile:', error);
        return null;
    }
    return profile;
}
