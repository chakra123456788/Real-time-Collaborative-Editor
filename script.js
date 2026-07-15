const editor = document.getElementById("editor");
const words = document.getElementById("words");
const characters = document.getElementById("characters");

editor.addEventListener("input", updateCount);

function updateCount(){

let text = editor.value.trim();

characters.innerHTML = editor.value.length;

if(text===""){
words.innerHTML=0;
}
else{
words.innerHTML=text.split(/\s+/).length;
}

}

function saveText(){

localStorage.setItem("document",editor.value);

alert("Document Saved");

}

function loadText(){

editor.value = localStorage.getItem("document") || "";

updateCount();

}

function clearText(){

editor.value="";

updateCount();

localStorage.removeItem("document");

}