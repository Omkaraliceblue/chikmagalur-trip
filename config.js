/* ============================================================
   EDIT THIS FILE ONLY
   1) Trip details shown on the registration page
   2) Firebase keys (see README.md, Step 1). Leave as null to
      test in DEMO MODE (data saved only in your own browser).
   ============================================================ */

window.TRIP = {
  name: "Chikmagalur Trip",
  tagline: "Office trip registration",
  date: "31 Dec 2026",
  time: "6:00 AM",            // <-- change to your actual departure time
  place: "Chikmagalur, Karnataka",
  note: "Register once with your employee code. Each code can register only once."
};

// Paste your Firebase web app config here, like:
// window.FIREBASE_CONFIG = {
//   apiKey: "...", authDomain: "...", projectId: "...",
//   storageBucket: "...", messagingSenderId: "...", appId: "..."
// };
window.FIREBASE_CONFIG = null;

// Demo-mode admin password (only used when FIREBASE_CONFIG is null)
window.DEMO_ADMIN_PASSWORD = "admin123";
