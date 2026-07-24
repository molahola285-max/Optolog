import { initializeApp, getApps, getApp } from 'firebase/app';
import {
  getFirestore,
  collection,
  doc,
  setDoc,
  deleteDoc,
  onSnapshot,
  query,
  orderBy,
  writeBatch,
  getDocs,
} from 'firebase/firestore';
import { getAuth } from 'firebase/auth';
import firebaseConfig from '../../firebase-applet-config.json';
import { OptometryCase, UserAccount } from '../types';

// Initialize Firebase App
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();

// Initialize Firestore with specific database ID if specified
export const db = firebaseConfig.firestoreDatabaseId
  ? getFirestore(app, firebaseConfig.firestoreDatabaseId)
  : getFirestore(app);

export const auth = getAuth(app);

// Collection References
export const CASES_COLLECTION = 'cases';
export const USERS_COLLECTION = 'users';

/**
 * Real-time listener for clinical cases
 */
export function subscribeToCases(
  onUpdate: (cases: OptometryCase[]) => void,
  onError?: (err: Error) => void
) {
  try {
    const q = query(collection(db, CASES_COLLECTION));
    return onSnapshot(
      q,
      (snapshot) => {
        const cases: OptometryCase[] = [];
        snapshot.forEach((docSnap) => {
          cases.push(docSnap.data() as OptometryCase);
        });
        // Sort descending by createdAt
        cases.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
        onUpdate(cases);
      },
      (error) => {
        console.error('Firestore cases subscription error:', error);
        if (onError) onError(error);
      }
    );
  } catch (err) {
    console.error('Failed to setup cases real-time listener:', err);
    return () => {};
  }
}

/**
 * Save or update a clinical case in real-time Cloud Firestore
 */
export async function saveCaseToCloud(caseData: OptometryCase): Promise<void> {
  try {
    const caseRef = doc(db, CASES_COLLECTION, caseData.id);
    await setDoc(caseRef, caseData, { merge: true });
  } catch (err) {
    console.error('Error saving case to Firestore cloud:', err);
    throw err;
  }
}

/**
 * Delete a single case from Cloud Firestore
 */
export async function deleteCaseFromCloud(id: string): Promise<void> {
  try {
    const caseRef = doc(db, CASES_COLLECTION, id);
    await deleteDoc(caseRef);
  } catch (err) {
    console.error('Error deleting case from Firestore cloud:', err);
    throw err;
  }
}

/**
 * Delete multiple cases from Cloud Firestore
 */
export async function deleteMultipleCasesFromCloud(ids: string[]): Promise<void> {
  try {
    const batch = writeBatch(db);
    ids.forEach((id) => {
      batch.delete(doc(db, CASES_COLLECTION, id));
    });
    await batch.commit();
  } catch (err) {
    console.error('Error deleting multiple cases from Firestore cloud:', err);
    throw err;
  }
}

/**
 * Clear all cases from Cloud Firestore
 */
export async function clearAllCasesFromCloud(): Promise<void> {
  try {
    const querySnapshot = await getDocs(collection(db, CASES_COLLECTION));
    const batch = writeBatch(db);
    querySnapshot.forEach((docSnap) => {
      batch.delete(docSnap.ref);
    });
    await batch.commit();
  } catch (err) {
    console.error('Error clearing all cases from Firestore cloud:', err);
    throw err;
  }
}

/**
 * Real-time listener for registered users
 */
export function subscribeToUsers(
  onUpdate: (users: UserAccount[]) => void,
  onError?: (err: Error) => void
) {
  try {
    const q = query(collection(db, USERS_COLLECTION));
    return onSnapshot(
      q,
      (snapshot) => {
        const users: UserAccount[] = [];
        snapshot.forEach((docSnap) => {
          users.push(docSnap.data() as UserAccount);
        });
        onUpdate(users);
      },
      (error) => {
        console.error('Firestore users subscription error:', error);
        if (onError) onError(error);
      }
    );
  } catch (err) {
    console.error('Failed to setup users real-time listener:', err);
    return () => {};
  }
}

/**
 * Save user account to cloud
 */
export async function saveUserToCloud(user: UserAccount): Promise<void> {
  try {
    const userRef = doc(db, USERS_COLLECTION, user.id);
    await setDoc(userRef, user, { merge: true });
  } catch (err) {
    console.error('Error saving user to Firestore cloud:', err);
    throw err;
  }
}
