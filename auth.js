// auth.js
// Universal script to handle dynamic navbar changes and logout

document.addEventListener('DOMContentLoaded', async () => {
    // 1. Check Auth Status from Supabase
    let isAuthenticated = false;

    // Fallback if supabase isn't loaded (for local testing until the user adds keys)
    if (typeof supabaseClient !== 'undefined') {
        try {
            const { data: { session } } = await supabaseClient.auth.getSession();
            isAuthenticated = !!session;
            if (isAuthenticated && session) {
                // Safe to store locally for quick sync access in other scripts
                localStorage.setItem('isAuthenticated', 'true');
                localStorage.setItem('userId', session.user.id);
            } else {
                localStorage.removeItem('isAuthenticated');
            }
        } catch (err) {
            console.error("Auth check error", err);
            localStorage.removeItem('isAuthenticated');
        }
    } else {
        // Fallback to localstorage if supabase script isn't linked yet
        isAuthenticated = localStorage.getItem('isAuthenticated') === 'true';
    }

    const authNav = document.getElementById('authNav');
    const unauthNav = document.getElementById('unauthNav');

    // Update Desktop Nav
    if (authNav && unauthNav) {
        authNav.style.display = isAuthenticated ? 'flex' : 'none';
        unauthNav.style.display = isAuthenticated ? 'none' : 'flex';
    }

    // Identify Mobile Nav Elements (if present)
    const mobileAuthNav = document.getElementById('mobileAuthNav');
    const mobileUnauthNav = document.getElementById('mobileUnauthNav');
    if (mobileAuthNav && mobileUnauthNav) {
        mobileAuthNav.style.display = isAuthenticated ? 'flex' : 'none';
        mobileUnauthNav.style.display = isAuthenticated ? 'none' : 'flex';
    }

    // Mobile Menu Toggle Logic
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const mobileOverlay = document.querySelector('.mobile-overlay');
    const mobileNavPanel = document.querySelector('.mobile-nav-panel');

    if (mobileMenuBtn && mobileOverlay && mobileNavPanel) {
        mobileMenuBtn.addEventListener('click', () => {
            mobileOverlay.classList.add('active');
            mobileNavPanel.classList.add('active');
            document.body.style.overflow = 'hidden'; // Prevent background scrolling
        });

        // Close on overlay click
        mobileOverlay.addEventListener('click', () => {
            mobileOverlay.classList.remove('active');
            mobileNavPanel.classList.remove('active');
            document.body.style.overflow = '';
        });
    }

    // Listen for auth state changes
    if (typeof supabaseClient !== 'undefined') {
        supabaseClient.auth.onAuthStateChange((event, session) => {
            if (event === 'SIGNED_OUT') {
                localStorage.removeItem('isAuthenticated');
                window.location.replace('index.html');
            } else if (event === 'SIGNED_IN') {
                localStorage.setItem('isAuthenticated', 'true');
                // You could trigger a UI refresh here instead of a hard reload
            }
        });
    }
});

async function logout(e) {
    if (e) e.preventDefault();

    if (typeof supabaseClient !== 'undefined') {
        await supabaseClient.auth.signOut();
    }

    // Clear local storage regardless
    localStorage.removeItem('isAuthenticated');
    localStorage.removeItem('userId');
    localStorage.removeItem('userRole');
    localStorage.removeItem('userEmail');
    localStorage.removeItem('userName');
    // Clear demo actions too
    localStorage.removeItem('roomRequested');
    localStorage.removeItem('foodOrdered');

    if (typeof supabaseClient === 'undefined') {
        window.location.replace('index.html');
    }
}
