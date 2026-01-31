const button = document.getElementById("btn");
const paragraph = document.getElementById("prg");

function clickHandler() {
  paragraph.style.display = "block";
}

button.addEventListener("click", clickHandler);
