
let username =
localStorage.getItem("username");

document.getElementById("welcome")
.innerText =
"Welcome, " + username + " 💜";

function sendMessage() {

    let text =
    document.getElementById("messageInput").value;

    if(text === "") return;

    let message =
    document.createElement("p");
    
message.innerHTML =
"<b>" + username + "</b><br>" + text;
    
    document
    .getElementById("messages")
    .appendChild(message);

    document
    .getElementById("messageInput")
    .value = "";
}
