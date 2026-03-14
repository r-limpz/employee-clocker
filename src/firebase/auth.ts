import { 
  signInWithPopup, 
  signOut, 
  onAuthStateChanged, 
  type User 
} from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { auth, db, googleProvider } from "./config";

/**
 * Checks if a user's email exists as a Document ID in the 'whitelist' collection
 */
export const isUserWhitelisted = async (email: string | null): Promise<boolean> => {
  if (!email) return false;
  
  console.log("Checking whitelist for exactly this string:", email); // ADD THIS
  
  try {
    // in auth.ts
    const docRef = doc(db, "whitelist", email.toLowerCase());
    const docSnap = await getDoc(docRef);
    console.log("Does document exist in Firestore?", docSnap.exists()); // ADD THIS
    return docSnap.exists();
  } catch (error) {
    console.error("Whitelist check failed:", error);
    return false;
  }
};

/**
 * Initiates Google Login and provides detailed debugging if it fails
 */
export const loginWithGoogle = async (): Promise<User | null> => {
  try {
    const result = await signInWithPopup(auth, googleProvider);
    console.log("Google Auth Success for:", result.user.email);

    const allowed = await isUserWhitelisted(result.user.email);

    if (!allowed) {
      console.warn("User authenticated but NOT found in whitelist document IDs.");
      await logoutUser();
      throw new Error("Your email is not authorized.");
    }

    return result.user;
  } catch (error: any) {
    // This is the important part for your debugging!
    console.error("FULL AUTH ERROR OBJECT:", error);
    console.error("Error Code:", error.code);
    console.error("Error Message:", error.message);
    throw error; 
  }
};

export const logoutUser = async (): Promise<void> => {
  try {
    await signOut(auth);
  } catch (error) {
    console.error("Logout Error:", error);
  }
};

export const getCurrentUser = (): Promise<User | null> => {
  return new Promise((resolve, reject) => {
    const removeListener = onAuthStateChanged(
      auth,
      (user) => {
        removeListener();
        resolve(user);
      },
      reject
    );
  });
};