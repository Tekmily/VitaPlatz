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

// Connect to the (default) database
export const adminDb = getFirestore(admin.app());
export const adminAuth = admin.auth();
console.log(`[Firebase Admin] adminDb initialized for project: ${firebaseConfig.projectId}, database: (default)`);

adminDb.listCollections().then(collections => {
  console.log("[Firebase Admin] Existing collections:", collections.map(c => c.id));
}).catch(err => {
  console.error("[Firebase Admin] Could not list collections:", err);
});
