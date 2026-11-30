/* ------------------------------------------------------------------
   Barakah Essentials store settings.
   This is the ONLY file you edit to connect the store to your database.
   Steps are in SETUP.md. The Firebase web config below is meant to be
   public (it is not a secret) — your data is protected by firestore.rules.
------------------------------------------------------------------- */

window.STORE_CONFIG = {
  firebase: {
    apiKey: "AIzaSyDQHEaxSsOcmMeJvwx1eMK46XYxPTn5Wq4",
    authDomain: "barakah-essentials.firebaseapp.com",
    projectId: "barakah-essentials",
    appId: "1:389337576778:web:b2d31060604ae40d197db3"
  },
  // Must match the administrator UID configured in firestore.rules.
  // This is an identifier, not a password or secret.
  adminUid: "REPLACE_WITH_FIREBASE_ADMIN_UID",
  currency: "Le",
  whatsappLink: "https://rb.gy/5b6zuz",
  defaultCountryCode: "232",
  lowStockThreshold: 5
};

