const menu = document.getElementById("menu");
const editor = document.getElementById("editor");
const newMap = document.getElementById("newMap");
newMap.addEventListener("click", function (){
    menu.classList.add("hidden");
    editor.classList.remove("hidden");
});