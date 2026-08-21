import { auth } from "./firebase.js";
import { signInWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/12.1.0/firebase-auth.js";

const loginBtn = document.getElementById("loginBtn");

loginBtn.addEventListener("click", async (e) => {
    e.preventDefault();

        const email = document.getElementById("username").value.trim();
            const password = document.getElementById("password").value.trim();

                if (!email || !password) {
                        alert("Please fill all fields");
                                return;
                                    }

                                        try {

                                                await signInWithEmailAndPassword(auth, email, password);
                                                
                                                localStorage.setItem("loggedIn", "true");
                                                
                                                        window.location.href = "home.html";

                                                            } catch (error) {

                                                                    alert(error.message);

                                                                        }

                                                                        });