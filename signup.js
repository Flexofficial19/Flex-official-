import { auth, db } from "./firebase.js";

import {
  createUserWithEmailAndPassword
  } from "https://www.gstatic.com/firebasejs/12.1.0/firebase-auth.js";

  import {
    doc,
      setDoc
      } from "https://www.gstatic.com/firebasejs/12.1.0/firebase-firestore.js";

const signupBtn = document.getElementById("signupBtn");

signupBtn.addEventListener("click", async (e) => {

e.preventDefault();

const fullName = document.getElementById("fullName").value.trim();
const username = document.getElementById("signupUsername").value.trim();
const email = document.getElementById("signupEmail").value.trim();
const password = document.getElementById("signupPassword").value.trim();
const confirmPassword = document.getElementById("confirmPassword").value.trim();

if (!fullName || !username || !email || !password || !confirmPassword) {
alert("Please fill all fields");
return;
}

if (password !== confirmPassword) {
alert("Passwords do not match");
return;
}

try {

await createUserWithEmailAndPassword(auth, email, password);

const user = auth.currentUser;

await setDoc(doc(db, "users", user.uid), {
    uid: user.uid,
            fullName,
                        username,
                                        email,
                                                            profileImage: "",
                                                                                    bio: "",
                                                                                                                createdAt: new Date().toISOString()
                                                                                                                                            });



                                                                                                                                            alert("Account Created Successfully ✅");

                                                                                                                                            window.location.href = "login.html";

                                                                                                                                            } 

                                                                                                                                            catch (error) {
                                                                                                                                                  console.log(error);
                                                                                                                                                      alert(error.code + "\n" + error.message);
                                                                                                                                                      }
                                                                                                                                            

                                                                                                                                            

                                                                                                                                    

                                                                                                                                            });