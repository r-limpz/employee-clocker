import { 
  signInWithPopup, 
  signOut, 
  onAuthStateChanged, 
  GoogleAuthProvider,
  signInWithCredential,
  type User 
} from "firebase/auth";
import { doc, getDoc, getFirestore } from "firebase/firestore";
import { auth } from "./config"; 

const db = getFirestore();
const googleProvider = new GoogleAuthProvider();

// 1. Whitelist Check Logic
export const isUserWhitelisted = async (email: string | null): Promise<boolean> => {
  if (!email) return false;
  try {
    const docRef = doc(db, "whitelist", email.toLowerCase());
    const docSnap = await getDoc(docRef);
    return docSnap.exists();
  } catch (error) {
    console.error("Whitelist check failed:", error);
    return false;
  }
};

// 2. Main Login (Button Click)
export const loginWithGoogle = async (): Promise<User | null> => {
  try {
    const result = await signInWithPopup(auth, googleProvider);
    return await handleAuthLogic(result.user);
  } catch (error: any) {
    throw error;
  }
};

// 3. Modern "One Tap" Login
export const loginWithOneTapCredential = async (response: any): Promise<User | null> => {
  try {
    const credential = GoogleAuthProvider.credential(response.credential);
    const result = await signInWithCredential(auth, credential);
    return await handleAuthLogic(result.user);
  } catch (error: any) {
    throw error;
  }
};

// Internal Helper to verify user and kick them out if not allowed
const handleAuthLogic = async (user: User): Promise<User | null> => {
  const allowed = await isUserWhitelisted(user.email);
  if (!allowed) {
    await logoutUser();
    throw new Error("not authorized");
  }
  return user;
};

export const logoutUser = async (): Promise<void> => {
  await signOut(auth);
};

export const getCurrentUser = (): Promise<User | null> => {
  return new Promise((resolve, reject) => {
    const removeListener = onAuthStateChanged(auth, (user) => {
      removeListener();
      resolve(user);
    }, reject);
  });
};

