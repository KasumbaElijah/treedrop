/**
 * TreeDrop — Firebase Configuration
 * ------------------------------------------------------------
 * Replace the placeholder values below with your own Firebase
 * Web App configuration from:
 *   Firebase Console -> Project Settings -> Your apps -> Web app
 *
 * Until you replace these placeholders, TreeDrop automatically
 * runs in Local Demo Mode (saved in your browser's localStorage)
 * so you can preview and test every feature locally.
 */

export const firebaseConfig = {
  apiKey: "YOUR_FIREBASE_API_KEY",
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT_ID.firebasestorage.app",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_FIREBASE_APP_ID"
};

/**
 * Returns true once you have replaced the placeholder values above
 * with your real Firebase project credentials.
 */
export function isFirebaseConfigured() {
  const requiredKeys = ["apiKey", "projectId", "appId"];
  return requiredKeys.every((key) => {
    const val = firebaseConfig[key];
    return (
      typeof val === "string" &&
      val.trim().length > 0 &&
      !val.includes("YOUR_")
    );
  });
}
