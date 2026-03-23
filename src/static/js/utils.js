// Supabase client - shared across all pages
const SUPABASE_URL = "https://bagwatovrhptoojzjfhz.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJhZ3dhdG92cmhwdG9vanpqZmh6Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjM0NTI2MTIsImV4cCI6MjA3OTAyODYxMn0.Qh1tSXVlrnEBWoE8ZGGkWPY1ygUpPTtGdC4z4ZKwCSc";
const supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

if (!window.supabase) {
    console.error("Supabase library not loaded");
}


// --- Utility Functions ---

function home() {
    window.location.href = "/pages/landing";
}

function load_avatar(avatar_url) {
    document.getElementById("avatar-icn").src = avatar_url;
}

// --- API Class ---

async function delete_user(accessToken, user_id) {
    if (!accessToken || !user_id) return;

    return;
}

// --- UI Functions ---

function toggleUserMenu() {
    const menu = document.getElementById("userDropdown");
    menu.classList.toggle("open");
}

// --- Initialisation ---

async function init() {
    const { data: sessionData, error: sessionError } = await supabaseClient.auth.getSession();
    const accessToken = sessionData.session?.access_token;
    const user = sessionData.session?.user;

    if (!user || !accessToken) return;
    const avatar_url = user?.user_metadata?.avatar_url;
    console.log(avatar_url);
    load_avatar(avatar_url);
}

// --- Event Listeners ---

document.addEventListener("DOMContentLoaded", init)



// Close menu if user clicks outside
document.addEventListener("click", function(event) {
    const menu = document.querySelector(".user-menu");
    const dropdown = document.getElementById("userDropdown");

    if (!menu || !dropdown) return; 

    if (!menu.contains(event.target)) {
        dropdown.classList.remove("open");
    }
});