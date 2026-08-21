const input = document.getElementById("aiInput");
const send = document.getElementById("aiSend");
const chat = document.getElementById("aiChat");

function sendAI() {

const text = input.value.trim();

if (!text) return;

const user = document.createElement("div");
user.className = "message me";
user.textContent = text;
chat.appendChild(user);

input.value = "";

setTimeout(() => {

const ai = document.createElement("div");
ai.className = "message other";
ai.textContent = "🤖 AI: I received your message: " + text;

chat.appendChild(ai);

chat.scrollTop = chat.scrollHeight;

}, 800);

}

send.addEventListener("click", sendAI);

input.addEventListener("keypress", (e) => {

if (e.key === "Enter") {

sendAI();

}

});