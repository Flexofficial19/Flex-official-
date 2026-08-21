
document.querySelectorAll(".notification-item").forEach(item=>{

    item.addEventListener("click",()=>{

    item.style.background="#8b5cf6";

    setTimeout(()=>{

    item.style.background="#181818";

    },300);

    });

    });
