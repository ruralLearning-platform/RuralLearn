
import { auth, db } from "./firebase.js";

import {
    onAuthStateChanged,
    signOut
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";

import {
    doc,
    getDoc
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";

export function protectDashboard(requiredRole) {

    const loginPage = requiredRole + "-login.html";

    // Hide the dashboard until the role is verified.
    document.body.style.visibility = "hidden";

    onAuthStateChanged(auth, async (user) => {

        if (!user) {
            window.location.replace(loginPage);
            return;
        }

        try {

            const userDoc = await getDoc(
                doc(db, "users", user.uid)
            );

            if (!userDoc.exists() ||
                userDoc.data().role !== requiredRole) {

                await signOut(auth);
                window.location.replace(loginPage);
                return;
            }

            // Authorized user.
            document.body.style.visibility = "visible";

        } catch (error) {

            console.error("Dashboard verification failed:", error);

            await signOut(auth);
            window.location.replace(loginPage);

        }

    });

}
