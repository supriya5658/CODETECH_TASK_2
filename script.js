const chatBody = document.getElementById("chat-body");
const messageInput = document.getElementById("message-input");
const sendBtn = document.getElementById("send-btn");

const USERNAME = "Me"; 
let messages = [];


if (localStorage.getItem("chatMessages")) {
  messages = JSON.parse(localStorage.getItem("chatMessages"));
  messages.forEach(msg => displayMessage(msg));
}


function displayMessage(msg) {
  const bubble = document.createElement("div");
  bubble.classList.add("chat-bubble", msg.user === USERNAME ? "sent" : "received");

  const messageText = document.createElement("p");
  messageText.textContent = msg.message;
  bubble.appendChild(messageText);

  const time = document.createElement("span");
  time.classList.add("time");
  time.textContent = msg.time;
  bubble.appendChild(time);

  chatBody.appendChild(bubble);
  chatBody.scrollTop = chatBody.scrollHeight;
}

function sendMessage() {
  const text = messageInput.value.trim();
  if (!text) return;

  const msg = {
    user: USERNAME,
    message: text,
    time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
  };

  messages.push(msg);
  localStorage.setItem("chatMessages", JSON.stringify(messages));

  displayMessage(msg);
  messageInput.value = "";
}


sendBtn.addEventListener("click", sendMessage);
messageInput.addEventListener("keypress", e => {
  if (e.key === "Enter") sendMessage();
});
