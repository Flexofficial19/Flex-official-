window.addEventListener("load",()=>{

    setTimeout(()=>{

    const loader=document.getElementById("loader");

    if(loader){

    loader.style.opacity="0";

    setTimeout(()=>{
    loader.remove();
    },600);

    }

    },1200);

    });






// ==============================
// FLEX APP SCRIPT v2.0
// ==============================

document.addEventListener("DOMContentLoaded", () => {

        const posts = document.getElementById("posts");
            const postBtn = document.getElementById("postBtn");
                const postInput = document.getElementById("postInput");

                    if (!posts || !postBtn || !postInput) {
                            return;
                                }

                                    postBtn.addEventListener("click", createPost);

                                        postInput.addEventListener("keydown", (e) => {
                                                if (e.key === "Enter") {
                                                            createPost();
                                                                    }
                                                                        });

                                                                        });



// ==============================
// CREATE POST
// ==============================

postBtn.addEventListener("click", createPost);

postInput.addEventListener("keydown", (e)=>{
    if(e.key==="Enter"){
            createPost();
                }
                });

                function createPost(){

                const text = postInput.value.trim();

                if(text==="") return;

                const article = document.createElement("article");

                article.className="post";

                article.innerHTML=`

                <div class="post-header">

                <div class="post-user">

                <img src="assets/profile.jpg">

                <div>

                <h3>You</h3>

                <p>Just now</p>

                </div>

                </div>

                <button>
                <i class="fa-solid fa-ellipsis"></i>
                </button>

                </div>

                <p class="caption">${text}</p>

                <img src="assets/post1.jpg" class="post-image">

                <div class="post-actions">

                <button class="like-btn">
                <i class="fa-regular fa-heart"></i>
                <span class="like-count">0</span>
                </button>

                <button class="comment-open">
                <i class="fa-regular fa-comment"></i>
                <span class="comment-count">0</span>
                </button>

                <button class="share-btn">
                <i class="fa-regular fa-paper-plane"></i>
                </button>

                <button class="save-btn">
                <i class="fa-regular fa-bookmark"></i>
                </button>

                </div>

                `;

                posts.prepend(article);

                postInput.value="";

                initPost(article);
                showToast("Post Created 🚀");

                }


                // ==============================
                // INIT POST
                // ==============================

                function initPost(post){

                // ---------- LIKE ----------

                const likeBtn = post.querySelector(".like-btn");
                const likeIcon = likeBtn.querySelector("i");
                const likeCount = likeBtn.querySelector(".like-count");

                likeBtn.addEventListener("click",()=>{

                let total = parseInt(likeCount.textContent);

                if(likeBtn.classList.contains("liked")){

                likeBtn.classList.remove("liked");

                likeIcon.className="fa-regular fa-heart";

                likeIcon.style.color="";

                likeCount.textContent=total-1;

                }else{

                likeBtn.classList.add("liked");

                likeIcon.className="fa-solid fa-heart";

                likeIcon.style.color="#ff2d55";

                likeCount.textContent=total+1;

                }

                });

                // ---------- DOUBLE TAP ----------

                const image = post.querySelector(".post-image");

                image.addEventListener("dblclick",()=>{

                if(!likeBtn.classList.contains("liked")){

                likeBtn.click();

                }

                });
                                                                                                                                                                                    
                                                                                                                                                                                    
                                                                                                                        // ---------- SAVE ----------

                                                                                                                        const saveBtn = post.querySelector(".save-btn");

                                                                                                                        saveBtn.addEventListener("click",()=>{

                                                                                                                        const icon=saveBtn.querySelector("i");

                                                                                                                        if(saveBtn.classList.contains("saved")){

                                                                                                                        saveBtn.classList.remove("saved");

                                                                                                                        icon.className="fa-regular fa-bookmark";

                                                                                                                        icon.style.color="";

                                                                                                                        }else{

                                                                                                                        saveBtn.classList.add("saved");

                                                                                                                        icon.className="fa-solid fa-bookmark";

                                                                                                                        icon.style.color="#8b5cf6";

                                                                                                                        }

                                                                                                                        });

                                                                                                                    
                                                                                                                    
// ---------- SHARE ----------

const shareBtn = post.querySelector(".share-btn");

shareBtn.addEventListener("click", async ()=>{

try{

await navigator.share({
title:"FLEX",
text:"Check out this post on FLEX!",
url:window.location.href
});

}catch(e){
showToast("Share cancelled");
}

});

// ---------- COMMENT ----------

const commentBtn = post.querySelector(".comment-open");

commentBtn.addEventListener("click",()=>{

const text = prompt("Write a comment");

if(!text) return;

const count = commentBtn.querySelector(".comment-count");

count.textContent = parseInt(count.textContent)+1;

showToast("Comment Posted 💬");

});
                                                                                                                    


      

      // ==============================
      // LOAD OLD POSTS
      // ==============================

      document.querySelectorAll(".post").forEach(post=>{

      initPost(post);

      });

      document.querySelectorAll(".comment-btn").forEach(btn=>{
            btn.addEventListener("click",()=>{
                    alert("Comment Working");
                        });
                        });
      

    ; // DOMContentLoaded End          
    
    
    function showToast(text){

        const toast=document.createElement("div");

        toast.className="toast";

        toast.textContent=text;

        document.body.appendChild(toast);

        setTimeout(()=>{
        toast.classList.add("show");
        },100);

        setTimeout(()=>{
        toast.classList.remove("show");

        setTimeout(()=>{
        toast.remove();
        },300);

        },2000);

        }


        

        const profileBtn = document.getElementById("profileBtn");

        if(profileBtn){
            profileBtn.addEventListener("click",()=>{
                    window.location.href="profile.html";
                        });
                        }


        document.querySelectorAll("a").forEach(link=>{

            link.addEventListener("click",function(e){

            const href=this.getAttribute("href");

            if(!href || href.startsWith("#")) return;

            e.preventDefault();

            document.body.classList.add("fade-out");

            setTimeout(()=>{
            window.location.href=href;
            },350);

            });

            });


            // ================= LIKE & SAVE =================

            document.querySelectorAll(".like-btn").forEach(btn=>{

            btn.addEventListener("click",()=>{

            btn.classList.toggle("active");

            });

            });

            document.querySelectorAll(".save-btn").forEach(btn=>{
                btn.onclick=()=>{
                const icon=btn.querySelector("i");
                icon.classList.toggle("fa-regular");
                icon.classList.toggle("fa-solid");
                btn.classList.toggle("saved");
                };
                });
            

            

            

        

    


            // ================= DOUBLE TAP LIKE =================

            document.querySelectorAll(".post-image").forEach(img=>{

            let lastTap = 0;

            img.addEventListener("click",()=>{

            const now = Date.now();

            if(now-lastTap<300){

            const post = img.closest(".post");

            const likeBtn = post.querySelector(".like-btn");

            if(likeBtn){

            likeBtn.classList.add("active");

            }

            }

            lastTap = now;

            });

            });
        


    // ================= HEART ANIMATION =================

    document.querySelectorAll(".post-image").forEach(img=>{

    img.addEventListener("dblclick",()=>{

    const heart=document.createElement("i");

    heart.className="fa-solid fa-heart heart-animation";

    img.parentElement.appendChild(heart);

    setTimeout(()=>{
    heart.remove();
    },800);

    });

    });

    document.querySelectorAll(".post img").forEach(img=>{

        img.addEventListener("dblclick",()=>{

        const heart=document.createElement("div");

        heart.innerHTML="❤️";

        heart.style.position="absolute";
        heart.style.left="50%";
        heart.style.top="50%";
        heart.style.transform="translate(-50%,-50%) scale(.5)";
        heart.style.fontSize="80px";
        heart.style.pointerEvents="none";
        heart.style.animation="heartPop .8s forwards";

        img.parentElement.style.position="relative";
        img.parentElement.appendChild(heart);

        setTimeout(()=>heart.remove(),800);

        });

        });


//story
    document.addEventListener("DOMContentLoaded",()=>{

        const ring=document.getElementById("myStoryRing");
        const story=localStorage.getItem("myStory");

        if(ring && story){

        ring.innerHTML=`<img src="${story}" class="my-story-img">`;

        }

        });
    }