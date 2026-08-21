const input = document.getElementById("messageInput");
const sendBtn = document.getElementById("sendBtn");
const chatBody = document.getElementById("chatBody");

function sendMessage(){

const text = input.value.trim();

if(text==="") return;

const msg = document.createElement("div");

msg.className = "message me";

msg.textContent = text;

chatBody.appendChild(msg);

input.value = "";

chatBody.scrollTop = chatBody.scrollHeight;

}

sendBtn.addEventListener("click", sendMessage);

input.addEventListener("keypress",(e)=>{

if(e.key==="Enter"){

sendMessage();

}});

const typing=document.getElementById("typing");

typing.style.display="block";


setTimeout(()=>{

    const reply=document.createElement("div");

        reply.className="message other";

            reply.textContent="👍 Nice!";

                chatBody.appendChild(reply);

                    chatBody.scrollTop=chatBody.scrollHeight;

                        },1000);



typing.style.display="none";


const status=document.getElementById("status");

setInterval(()=>{

if(Math.random()>0.5){

status.innerHTML='● Online';
status.style.color='#22c55e';

}else{

status.innerHTML='● Offline';
status.style.color='#ef4444';

}

},10000);