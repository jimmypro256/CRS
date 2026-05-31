import { initializeApp } from "firebase/app";
import { getFirestore, enableIndexedDbPersistence } from "firebase/firestore";
import { getAuth } from "firebase/auth";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyDD4yCvIxjXgbn3MlrQrEQZNkY21ErD4hA",
  authDomain: "guild-e664e.firebaseapp.com",
  projectId: "guild-e664e",
  storageBucket: "guild-e664e.appspot.com",
  messagingSenderId: "727850922512",
  appId: "1:727850922512:web:b41e54681face889879095",
  measurementId: "G-826ZZZRV7S"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
export const storage = getStorage(app);

try {
  enableIndexedDbPersistence(db).catch((err) => {
    if (err.code === 'failed-precondition') {
      console.log('Firestore persistence: Multiple tabs open');
    } else if (err.code === 'unimplemented') {
      console.log('Firestore persistence: Not available');
    }
  });
} catch (e) {
  console.log('Firestore persistence setup skipped');
}

export default app;
