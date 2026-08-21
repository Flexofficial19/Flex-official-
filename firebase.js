import { initializeApp } from "https://www.gstatic.com/firebasejs/12.1.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/12.1.0/firebase-auth.js";
import { getStorage } from "https://www.gstatic.com/firebasejs/12.1.0/firebase-storage.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/12.1.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyBwxF_vCTro4vagAsJ_bT1nBaprB_pakL0",
    authDomain: "flex-96283.firebaseapp.com",
      projectId: "flex-96283",
        storageBucket: "flex-96283.firebasestorage.app",
          messagingSenderId: "682564116961",
            appId: "1:682564116961:web:974bc7e246258d1d1ff2a0",
            };

            const app = initializeApp(firebaseConfig);

            export const auth = getAuth(app);
            export const storage = getStorage(app);
            export const db = getFirestore(app);

            export default app;