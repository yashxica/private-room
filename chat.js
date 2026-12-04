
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
 username + " : " + text;
    
    document
    .getElementById("messages")
    .appendChild(message);

    document
    .getElementById("messageInput")
    .value = "";
}
document
.getElementById("messageInput")
.addEventListener("keydown", function(event){

    if(event.key === "Enter"){
        event.preventDefault();
        sendMessage();
    }

});
