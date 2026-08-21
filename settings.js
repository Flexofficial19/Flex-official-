document.querySelectorAll(".setting-item").forEach(item=>{

    item.addEventListener("click",()=>{

    if(item.classList.contains("logout")){

    if(confirm("Logout from FLEX?")){

    window.location.href="login.html";

    }

    }

    });

    });
