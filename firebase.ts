
import { initializeApp, getApps, getApp } from 'firebase/app';
import { getFirestore, collection, addDoc, query, orderBy, onSnapshot, serverTimestamp, getDocs, where, setDoc, doc, getDocFromServer } from 'firebase/firestore';
import { getAuth, signInAnonymously, setPersistence, browserLocalPersistence, onAuthStateChanged } from 'firebase/auth';

// Hardcoded Firebase configuration for production reliability
const firebaseConfig = {
  projectId: "gen-lang-client-0187126137",
  appId: "1:56563545698:web:d4120f04c0a586cc7c033b",
  apiKey: "AIzaSyC3wzgXdcPkmZQmcNHPdlXIpQ1QSM0xmzw",
  authDomain: "gen-lang-client-0187126137.firebaseapp.com",
  storageBucket: "gen-lang-client-0187126137.firebasestorage.app",
  messagingSenderId: "56563545698",
  measurementId: "G-XK473L4T5F",
  firestoreDatabaseId: "ai-studio-ca727ad9-bb5d-499a-af93-981a7de4beb7"
};

// Initialize Firebase only if it hasn't been initialized yet
const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);

// Initialize Firestore with the provided database ID
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);

export const auth = getAuth(app);

// Set persistence to LOCAL so the user is remembered on the device
setPersistence(auth, browserLocalPersistence).catch(err => console.error("Persistence error:", err));

// Test connection to Firestore
async function testConnection() {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
    console.log("Firestore connection successful");
  } catch (error) {
    if(error instanceof Error && error.message.includes('the client is offline')) {
      console.error("Please check your Firebase configuration. The client is offline.");
    }
  }
}
testConnection();

export { collection, addDoc, query, orderBy, onSnapshot, serverTimestamp, getDocs, where, setDoc, doc, signInAnonymously, onAuthStateChanged };
