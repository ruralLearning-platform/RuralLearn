
import { initializeApp } from
"https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";

import { getAuth } from
"https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";

import { getFirestore } from
"https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";

const firebaseConfig = {
    apiKey: "AIzaSyBjC2Imt1DvEGi5VT_4bIskxd8EFOfKSac",
    authDomain: "rurallearn-44a7e.firebaseapp.com",
    projectId: "rurallearn-44a7e",
    storageBucket: "rurallearn-44a7e.firebasestorage.app",
    messagingSenderId: "18239262345",
    appId: "1:18239262345:web:1de8bf0f03206469434058",
    measurementId: "G-QX7V5T1TBH"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
