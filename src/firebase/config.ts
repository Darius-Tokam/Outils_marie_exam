/**
 * Billet 22 - Configuration Firebase. Console Firebase > Parametres du projet >
 * Vos applications > Web (</>) : coller ici les valeurs affichees.
 */
export const firebaseConfig = {
  apiKey:            "AIzaSyAWRmCYrZOH6xgsbanoktD0ZyrSpib59kA",
  authDomain:        "gen-lang-client-0324866056.firebaseapp.com",
  projectId:         "gen-lang-client-0324866056",
  storageBucket:     "gen-lang-client-0324866056.firebasestorage.app",
  messagingSenderId: "1004449461785",
  appId:             "1:1004449461785:web:4ba2a55c041534d1341c88"
};

/** Faux tant que la configuration est vide : l'application reste alors 100 % locale. */
export function isFirebaseConfigured(): boolean {
  return firebaseConfig.apiKey !== "";
}
