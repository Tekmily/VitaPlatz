// © Yusuf Tekmil - All Rights Reserved
import admin from 'firebase-admin';
import { getFirestore } from 'firebase-admin/firestore';
import firebaseConfig from '../firebase-applet-config.json';

// In AI Studio environment, admin.initializeApp() with no arguments is the most reliable
// It automatically picks up credentials and project ID from the environment.
if (!admin.apps.length) {
  try {
    // Try with config first
    admin.initializeApp({
      projectId: firebaseConfig.projectId,
    });
    console.log(`[Firebase Admin] Initialized with config projectId: ${firebaseConfig.projectId}`);
  } catch (err) {
    console.warn(`[Firebase Admin] Init with config failed, trying default init...`, err);
    admin.initializeApp();
  }
}

// Database selection strategy:
// 1. Try named database if provided
// 2. Fallback to (default) if naming fails or is missing
const dbId = (firebaseConfig.firestoreDatabaseId && firebaseConfig.firestoreDatabaseId !== 'YOUR_DATABASE_ID')
  ? firebaseConfig.firestoreDatabaseId
  : '(default)';

console.log(`[Firebase Admin] Connecting to database: ${dbId}`);

let _db: admin.firestore.Firestore | null = null;

export const getAdminDb = () => {
  if (!_db) {
    _db = getFirestore(dbId);
  }
  return _db;
};

// For backward compatibility, we can also export a proxy or just the variable
// However, it's safer to use the getter. 
// Let's use the getter in server.ts and seedService.
export const adminDb = getFirestore(dbId);
export const adminAuth = admin.auth();
