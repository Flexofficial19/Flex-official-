const editBtn = document.querySelector(".edit-profile");

editBtn.addEventListener("click",()=>{

const name = prompt("Enter your name");

if(name){

document.querySelector(".profile-page h2").textContent = name;

}

});

const bio = document.getElementById("bio");

bio.addEventListener("click",()=>{

const newBio = prompt("Edit Bio", bio.textContent);

if(newBio){
    bio.textContent = newBio;
    }

    });

    const profileImg = document.querySelector(".profile-avatar");
    const imageInput = document.getElementById("profileImage");
    const photoBtn = document.querySelector(".edit-photo");

    photoBtn.addEventListener("click", () => {
        imageInput.click();
        });

        imageInput.addEventListener("change", () => {
            const file = imageInput.files[0];
                if (!file) return;

                    profileImg.src = URL.createObjectURL(file);
                    });

                    const followBtn = document.getElementById("followBtn");

                    followBtn.addEventListener("click", () => {

                    if(followBtn.textContent === "Follow"){

                    followBtn.textContent = "Following";
                    followBtn.style.background = "#22c55e";

                    }else{

                    followBtn.textContent = "Follow";
                    followBtn.style.background = "#8b5cf6";

                    }

                    });

                    const followersBtn = document.getElementById("followersBtn");
                    const popup = document.getElementById("followersPopup");
                    const closePopup = document.getElementById("closePopup");

                    followersBtn.addEventListener("click", () => {
                        popup.style.display = "flex";
                        });

                        closePopup.addEventListener("click", () => {
                            popup.style.display = "none";
                            });

                            popup.addEventListener("click", (e) => {
                                if (e.target === popup) {
                                        popup.style.display = "none";
                                            }
                                            });

                   const followingBtn = document.getElementById("followingBtn");
                   const followingPopup = document.getElementById("followingPopup");
                   const closeFollowingPopup = document.getElementById("closeFollowingPopup");

                   followingBtn.addEventListener("click", () => {
                       followingPopup.style.display = "flex";
                       });

                       closeFollowingPopup.addEventListener("click", () => {
                           followingPopup.style.display = "none";
                           });

                           followingPopup.addEventListener("click", (e) => {
                               if (e.target === followingPopup) {
                                       followingPopup.style.display = "none";
                                           }
                                           });                         