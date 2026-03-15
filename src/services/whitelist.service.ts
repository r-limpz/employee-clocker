import { doc, getDoc } from "firebase/firestore";
import { db } from "./firebase.config";

/**
 * Checks if a normalized email exists in the Firestore 'whitelist' collection.
 */
export const checkWhitelist = async (email: string | null): Promise<boolean> => {
  if (!email) return false;
  
  try {
    const normalizedEmail = email.trim().toLowerCase();
    const docRef = doc(db, "whitelist", normalizedEmail);
    const docSnap = await getDoc(docRef);
    
    return docSnap.exists();
  } catch (error) {
    console.error("Firestore Whitelist Error:", error);
    return false; 
  }
};