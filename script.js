function joinRoom() {

let code =
document.getElementById("code").value;

let username =
document.getElementById("username").value;

if(code === "99999"){
    const allowedUsers = [
        "paro",
        "divy",
        "yashi"
    ];

    if(
        !allowedUsers.includes(
            username.toLowerCase()
        )
    ){
        alert("Access Denied");
        return;
    }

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
