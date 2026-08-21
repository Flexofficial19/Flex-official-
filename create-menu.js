document.querySelectorAll(".card").forEach((card,index)=>{

    card.style.opacity="0";
    card.style.transform="translateY(40px)";

    setTimeout(()=>{

    card.style.transition=".5s";

    card.style.opacity="1";
    card.style.transform="translateY(0)";

    },index*120);

    });

    const back=document.querySelector(".back-btn");

    back.addEventListener("click",()=>{

    document.body.style.opacity="0";

    setTimeout(()=>{

    window.location.href="home.html";

    },250);

    });
