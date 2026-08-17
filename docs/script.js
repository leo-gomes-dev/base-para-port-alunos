let themeDots = document.getElementsByClassName("theme--dot");

for (let i = 0; themeDots.length > i; i++) {
  themeDots[i].addEventListener("click", function () {
    let mode = this.dataset.mode;
    setTheme(mode);
  });
}

function setTheme(mode) {
  if (mode == "default") {
    document.getElementById("themestyle").href = "default.css";
  } else if (mode == "blue") {
    document.getElementById("themestyle").href = "blue.css";
  } else if (mode == "green") {
    document.getElementById("themestyle").href = "green.css";
  } else if (mode == "purple") {
    document.getElementById("themestyle").href = "purple.css";
  }
  localStorage.setItem("theme", mode);
}
