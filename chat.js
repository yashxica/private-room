import { initializeApp } from
"https://www.gstatic.com/firebasejs/10.13.2/firebase-app.js";

import {
  getFirestore,
  collection,
  addDoc,
  onSnapshot,
  doc,
  setDoc,
  getDocs,
  deleteDoc,
  updateDoc
} from
"https://www.gstatic.com/firebasejs/10.13.2/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyCcj0LFTRZZBWKqLZLRh20EIK_tDA98eGU",
  authDomain: "divy23.firebaseapp.com",
  projectId: "divy23",
  storageBucket: "divy23.firebasestorage.app",
  messagingSenderId: "570549344584",
  appId: "1:570549344584:web:0defd6f3c405d8f28ffb7d"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

let username = localStorage.getItem("username");

let replyText = "";

 setDoc(
doc(db, "users", username),
{
  online: true,
  username: username
}
);
window.addEventListener("beforeunload", () => {

  setDoc(
    doc(db, "users", username),
    {
      online: false,
      username: username
    }
  );

});

document.getElementById("roomName").textContent =
"💜Divy & Paro💜";

async function sendMessage() {

  let text =
  document.getElementById("messageInput").value;

  if(text === "") return;

  await addDoc(
    collection(db, "messages"),
    {
      username: username,
      text: text,
      timestamp: Date.now(),
      reply: replyText
    }
  );

  document.getElementById("messageInput").value = "";
replyText = "";

document.getElementById("replyPreview")
.textContent = "";
}

window.sendMessage = sendMessage;
document
.getElementById("messageInput")
.addEventListener("input", async function(){

  await setDoc(
    doc(db,"users",username),
    {
      online:true,
      username:username,
      typing:true
    },
    { merge:true }
  );
await setDoc(
  doc(db,"users",username),
  {
    typing:false
  },
  { merge:true }
);
});
onSnapshot(
  collection(db, "messages"),
  (snapshot) => {

    const messages =
    document.getElementById("messages");

    messages.innerHTML = "";

    snapshot.forEach((doc) => {

      const data = doc.data();

      let message = document.createElement("p");
      if(
data.username.trim().toLowerCase() ===
username.trim().toLowerCase()
){
    message.classList.add("mine");
}
else{
    message.classList.add("other");
}
let deleteBtn = "";

if(
data.username.trim().toLowerCase() ===
username.trim().toLowerCase()
){
    deleteBtn =
    `<button onclick="deleteMessage('${doc.id}')">🗑️</button>`;
}
      let time = "";

      if(data.timestamp){
        time =
        new Date(data.timestamp)
        .toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit"
        });
      }
let replyHtml = "";

if(data.reply){
    replyHtml =
    "<div style='font-size:12px;opacity:0.8;border-left:3px solid white;padding-left:5px;margin-bottom:5px;'>" +
    "↩️ " + data.reply +
    "</div>";
}
      message.innerHTML =
replyHtml +
"<b>" + data.username + "</b><br>" +
data.text +
"<br><small>" + time + "</small>" +
deleteBtn +
' <button class="replyBtn">↩️</button>';

      messages.appendChild(message);
      const replyBtn = message.querySelector(".replyBtn");

if(replyBtn){

  replyBtn.addEventListener("click", function(){

    alert("Saved");

    replyText = data.text;

    document.getElementById("replyPreview")
    .textContent =
    "↩️ Replying to: " + data.text;

  });

}
      messages.scrollTop = messages.scrollHeight;

    });

  }
);

document
.getElementById("messageInput")
.addEventListener("keydown", function(event){

  if(event.key === "Enter"){
    sendMessage();
  }

});
document
.getElementById("sendBtn")
.addEventListener("click", function(){

sendMessage();

});
onSnapshot(
collection(db, "users"),
(snapshot)=>{

let count = 0;
  let typingUser="";

snapshot.forEach((doc)=>{
  const data = doc.data();

  if(data.online){
    if(
  data.typing &&
  data.username !== username
){
  typingUser = data.username;
}
    count++;
  }
  if(typingUser !== ""){
  document.getElementById("typing")
  .textContent =
  "✍️ " + typingUser + " is typing...";
}
else{
  document.getElementById("typing")
  .textContent = "";
}
});

document.getElementById("status")
.textContent =
"🟢 " + count + " online";

});
async function clearChat(){

  const snapshot =
  await getDocs(
    collection(db,"messages")
  );

  snapshot.forEach(async (item)=>{

    await deleteDoc(item.ref);

  });

}

document
.getElementById("clearBtn")
.addEventListener("click", function(){
    clearChat();

});
window.deleteMessage = async function(id){

  await deleteDoc(
    doc(db,"messages",id)
  );

}
window.replyToMessage = function(text){
  
  replyText = text;
alert("Saved:  " + replyText);
  document.getElementById("replyPreview")
  .textContent =
  "↩️ Replying to: " + text;

}
