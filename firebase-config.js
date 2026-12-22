/**
 * TreeDrop — Firebase Configuration
 * ------------------------------------------------------------
 * Connected to Firebase project: treedrop-elijah
 */

export const firebaseConfig = {
  apiKey: "AIzaSyCLHLFYzTsdF-QmwW76l5v16DyACwXmSHo",
  authDomain: "treedrop-elijah.firebaseapp.com",
  projectId: "treedrop-elijah",
  storageBucket: "treedrop-elijah.firebasestorage.app",
  messagingSenderId: "536454289257",
  appId: "1:536454289257:web:076fab18e6d85152698ff8"
};

/**
 * Returns true once valid Firebase project credentials are present.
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
