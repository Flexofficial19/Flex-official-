// ================= FLEX STORY =================

const progress = document.querySelector(".progress-bar");
const storyImage = document.getElementById("storyImage");

const stories = [
    "assets/story1.jpg",
        "assets/story2.jpg",
            "assets/story3.jpg",
                "assets/story4.jpg"
                ];

                let index = 0;
                let timer;

                function loadStory(){

                    storyImage.src = stories[index];

                        progress.style.animation = "none";
                            progress.offsetHeight;
                                progress.style.animation = "storyProgress 5s linear forwards";

                                    clearTimeout(timer);

                                        timer = setTimeout(nextStory,5000);
                                        }

                                        function nextStory(){

                                            index++;

                                                if(index >= stories.length){

                                                        window.location.href="home.html";
                                                                return;

                                                                    }

                                                                        loadStory();

                                                                        }

                                                                        function prevStory(){

                                                                            if(index>0){

                                                                                    index--;

                                                                                            loadStory();

                                                                                                }

                                                                                                }

                                                                                                document.querySelector(".story-nav-right").addEventListener("click",nextStory);

                                                                                                document.querySelector(".story-nav-left").addEventListener("click",prevStory);

                                                                                                // Hold to pause

                                                                                                storyImage.addEventListener("touchstart",()=>{

                                                                                                    progress.style.animationPlayState="paused";
                                                                                                        clearTimeout(timer);

                                                                                                        });

                                                                                                        storyImage.addEventListener("touchend",()=>{

                                                                                                            progress.style.animationPlayState="running";

                                                                                                                timer=setTimeout(nextStory,2000);

                                                                                                                });

                                                                                                                // Like

                                                                                                                document.querySelector(".story-action").addEventListener("click",function(){

                                                                                                                    this.innerHTML='<i class="fa-solid fa-heart"></i>';

                                                                                                                        this.style.background="#ff2d55";

                                                                                                                        });

                                                                                                                        // Reply

                                                                                                                        document.querySelector(".story-send").addEventListener("click",()=>{

                                                                                                                            const input=document.querySelector(".story-bottom input");

                                                                                                                                if(input.value.trim()=="") return;

                                                                                                                                    alert("Reply Sent ✅");

                                                                                                                                        input.value="";

                                                                                                                                        });

                                                                                                                                        loadStory();