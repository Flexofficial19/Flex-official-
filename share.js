document.querySelectorAll(".share-item").forEach(item=>{

    item.addEventListener("click",()=>{

    const text=item.innerText;

    if(text.includes("Copy")){

    navigator.clipboard.writeText(window.location.href);

    alert("Link copied!");

    }

    else{

    alert(text+" feature will be connected to backend.");

    }

    });

    });
