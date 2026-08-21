const input = document.getElementById("commentInput");
const button = document.getElementById("sendComment");
const list = document.querySelector(".comments-list");

button.addEventListener("click",()=>{

const text = input.value.trim();

if(text==="") return;

const comment=document.createElement("div");

comment.className="comment-item";

comment.innerHTML=`
<img src="assets/profile.jpg">
<div>
<b>You</b>
<p>${text}</p>
</div>
`;

list.appendChild(comment);

input.value="";

list.scrollTop=list.scrollHeight;

});