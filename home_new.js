const post=document.getElementById("postImage");
const heart=document.getElementById("likeAnimation");

post.addEventListener("dblclick",()=>{

    heart.classList.add("show");

    setTimeout(()=>{
        heart.classList.remove("show");
    },800);

});
    const save=document.querySelector(".save-btn");

    save.addEventListener("click",()=>{

        save.classList.toggle("saved");

        if(save.classList.contains("saved")){

            save.classList.remove("fa-regular");
            save.classList.add("fa-solid");

        }else{

            save.classList.remove("fa-solid");
            save.classList.add("fa-regular");

        }

    });
        