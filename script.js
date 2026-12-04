function joinRoom() {

let code =
document.getElementById("code").value;

let username =
document.getElementById("username").value;

if(code === "BUTTERFLY719"){

    localStorage.setItem(
        "username",
        username
    );

    window.location.href =
    "chat.html";

}
else{

    alert("Wrong Invite Code");

}

}
