function sendMessage() {

    let text =
    document.getElementById("messageInput").value;

    if(text === "") return;

    let message =
    document.createElement("p");

    message.innerText = text;

    document
    .getElementById("messages")
    .appendChild(message);

    document
    .getElementById("messageInput")
    .value = "";
}
