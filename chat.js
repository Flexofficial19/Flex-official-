const input = document.getElementById("messageInput");
const sendBtn = document.getElementById("sendBtn");
const chatBody = document.getElementById("chatBody");

sendBtn.onclick = sendMessage;

input.addEventListener("keypress", function(e) {
    if (e.key === "Enter") {
            sendMessage();
                }
                });

                function sendMessage() {

                    const text = input.value.trim();

                        if (text === "") return;

                            const msg = document.createElement("div");

                                msg.className = "sent";

                                    msg.innerHTML = `
                                    ${text}
                                    <span class="seen">✔✔</span>
                                    `;

                                        chatBody.appendChild(msg);

                                            input.value = "";

                                                chatBody.scrollTop = chatBody.scrollHeight;
                                                }

                                                const emojiBtn = document.getElementById("emojiBtn");

                                                const emojis = ["😀","😂","😍","🥰","😎","🔥","❤️","👍","🎉","🚀"];

                                                emojiBtn.addEventListener("click", () => {

                                                const randomEmoji =
                                                emojis[Math.floor(Math.random()*emojis.length)];

                                                input.value += randomEmoji;

                                                input.focus();

                                                });

                                                const fileInput = document.getElementById("fileInput");

                                                fileInput.addEventListener("change", () => {

                                                if (!fileInput.files.length) return;

                                                const file = fileInput.files[0];

                                                const msg = document.createElement("div");
                                                msg.className = "sent";

                                                if (file.type.startsWith("image/")) {

                                                const img = document.createElement("img");
                                                img.src = URL.createObjectURL(file);
                                                img.style.maxWidth = "200px";
                                                img.style.borderRadius = "12px";

                                                msg.appendChild(img);

                                                } else {

                                                msg.textContent = file.name;

                                                }

                                                chatBody.appendChild(msg);

                                                chatBody.scrollTop = chatBody.scrollHeight;

                                                });

                                                const voiceBtn = document.getElementById("voiceBtn");

                                                voiceBtn.addEventListener("click", () => {

                                                alert("Voice Recording feature will be connected with backend.");

                                                });

                                                const typing = document.getElementById("typing");

                                                messageInput.addEventListener("input", () => {
                                                    typing.style.display = "block";

                                                        clearTimeout(window.typingTimer);

                                                            window.typingTimer = setTimeout(() => {
                                                                    typing.style.display = "none";
                                                                        }, 1000);
                                                                        });

                                                                        function sendMessage() {

                                                                            const text = messageInput.value.trim();

                                                                                if(text==="") return;

                                                                                    const div = document.createElement("div");

                                                                                        div.className = "sent";

                                                                                            div.innerHTML = `
                                                                                                    ${text}
                                                                                                            <span class="seen">✔ Sent</span>
                                                                                                                `;

                                                                                                                    chatBody.appendChild(div);

                                                                                                                        messageInput.value="";

                                                                                                                            typing.style.display="none";

                                                                                                                                chatBody.scrollTop = chatBody.scrollHeight;

                                                                                                                                }


                                                                                                                                fileInput.addEventListener("change", () => {

                                                                                                                                    const file = fileInput.files[0];

                                                                                                                                    if(!file) return;

                                                                                                                                    const url = URL.createObjectURL(file);

                                                                                                                                    const div = document.createElement("div");

                                                                                                                                    div.className = "sent";

                                                                                                                                    div.innerHTML = `
                                                                                                                                    <img src="${url}" class="chat-image">
                                                                                                                                    <span class="seen">✔ Sent</span>
                                                                                                                                    `;

                                                                                                                                    chatBody.appendChild(div);

                                                                                                                                    chatBody.scrollTop = chatBody.scrollHeight;

                                                                                                                                    });
                                                                                                                                
                                                                                                                                    chatBody.addEventListener("dblclick", (e)=>{

                                                                                                                                        const msg = e.target.closest(".sent,.received");

                                                                                                                                        if(!msg) return;

                                                                                                                                        msg.classList.toggle("message-liked");

                                                                                                                                        });

                                                                                                                                        chatBody.addEventListener("contextmenu",(e)=>{

                                                                                                                                            e.preventDefault();

                                                                                                                                            const msg = e.target.closest(".sent,.received");

                                                                                                                                            if(!msg) return;

                                                                                                                                            const action = prompt(
                                                                                                                                            "1 = Copy\n2 = Edit\n3 = Delete"
                                                                                                                                            );

                                                                                                                                            if(action==="1"){

                                                                                                                                            navigator.clipboard.writeText(msg.innerText);

                                                                                                                                            }

                                                                                                                                            else if(action==="2"){

                                                                                                                                            const text = prompt("Edit message",msg.innerText);

                                                                                                                                            if(text) msg.innerHTML = text;

                                                                                                                                            }

                                                                                                                                            else if(action==="3"){

                                                                                                                                            msg.remove();

                                                                                                                                            }

                                                                                                                                            });
                                                                                                                                        
                                                                                                                                    document.getElementById("voiceCall").onclick = () => {
                                                                                                                                            alert("Voice Call (Backend Required)");
                                                                                                                                            };

                                                                                                                                            document.getElementById("videoCall").onclick = () => {
                                                                                                                                                alert("Video Call (Backend Required)");
                                                                                                                                                };
                                                                                                                                    