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
  
  try {
    // in auth.ts
    const docRef = doc(db, "whitelist", email.toLowerCase());
    const docSnap = await getDoc(docRef);
    return docSnap.exists();
  } catch (error) {
    return false;
  }
};

/**
 * Initiates Google Login and provides detailed debugging if it fails
 */
export const loginWithGoogle = async (): Promise<User | null> => {
  try {
    const result = await signInWithPopup(auth, googleProvider);

    const allowed = await isUserWhitelisted(result.user.email);

    if (!allowed) {
      await logoutUser();
      throw new Error("Your email is not authorized.");
    }

    return result.user;
  } catch (error: any) {
    throw error; 
  }
};

export const logoutUser = async (): Promise<void> => {
  try {
    await signOut(auth);
  } catch (error) {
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