
alert("script is connected");

let helloBtn = document.getElementById("helloBtn");

helloBtn.addEventListener("click", function () {

  let name = document.getElementById("nameInput").value;

  document.getElementById("greeting").textContent =
    "Hello " + name + " Welcome to my profile";

});
