import { 
  signInWithPopup, 
  signOut, 
  onAuthStateChanged, 
  GoogleAuthProvider,
  signInWithCredential,
  type User 
} from "firebase/auth";
import { auth, googleProvider } from "./firebase.config";
import { checkWhitelist } from "./whitelist.service";

/**
 * Common logic to verify user whitelist status after any login method.
 */
const validateUserSession = async (user: User): Promise<User> => {
  const isAllowed = await checkWhitelist(user.email);
  
  if (!isAllowed) {
    await signOut(auth);
    throw new Error("UNAUTHORIZED_EMAIL");
  }
  
  return user;
};

export const loginWithGoogle = async (): Promise<User> => {
  const result = await signInWithPopup(auth, googleProvider);
  return validateUserSession(result.user);
};

export const loginWithOneTap = async (credentialString: string): Promise<User> => {
  const credential = GoogleAuthProvider.credential(credentialString);
  const result = await signInWithCredential(auth, credential);
  return validateUserSession(result.user);
};

export const logout = () => signOut(auth);

/**
 * Resolves with the current user or null. 
 * Use this for route guards or initial app loads.
 */
export const getCurrentUser = (): Promise<User | null> => {
  return new Promise((resolve, reject) => {
    const unsubscribe = onAuthStateChanged(
      auth,
      (user) => {
        unsubscribe();
        resolve(user);
      },
      reject
    );
  });
};