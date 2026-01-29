let count = 0;

document.getElementById("count").innerHTML = count;

function increascount() {
  count++;
  document.getElementById("count").innerHTML = count;
}

document.getElementById("count").innerHTML = count;
function dicreascount() {
  count--;
  if (count < 0) {
    count = 0;
  }
  document.getElementById("count").innerHTML = count;
}

document.getElementById("count").innerHTML = count;
function resatecount() {
  count = 0;
  document.getElementById("count").innerHTML = count;
}


document.getElementById("open1").addEventListener("click", function () {
  document.getElementById("model").style.display = "block";
});

document.getElementById("close1").addEventListener("click", function () {
  document.getElementById("model").style.display = "none";
});

const open = document.getElementById("open");
const close = document.getElementById("close");
const model = document.getElementById("Model");

function openModel() {
  model.classList.add("show");
}
function closemodel() {
  model.classList.remove("show");
}
