import { auth } from "./firebase.js";
import { onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";

const emailLabel = document.querySelector("#adminEmail");
onAuthStateChanged(auth, user => {
  if (!user) {
    window.location.replace("./index.html");
    return;
  }
  emailLabel.textContent = user.email || "Signed in";
});

document.querySelector("#logoutButton").addEventListener("click", async () => {
  try {
    await signOut(auth);
    window.location.replace("./index.html");
  } catch (error) {
    console.error("Sign out failed:", error);
    alert("Could not sign out. Please try again.");
  }
});
