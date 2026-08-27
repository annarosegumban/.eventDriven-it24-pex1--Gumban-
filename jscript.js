const name = document.getElementById("name");
const greet = document.getElementById("greet");
const output = document.getElementById("output");

name.addEventListener("input", function() {
    output.textContent = "";
});

greet.addEventListener("click", function() {
    output.textContent =
        "Hello, " + name.value + "! Welcome to Event-Driven Programming.";
});
