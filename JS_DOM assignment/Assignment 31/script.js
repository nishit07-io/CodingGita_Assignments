let form = document.getElementById("myForm")
let name = document.getElementById("name")
let message = document.getElementById("message")
form.addEventListener("submit", clickFunc)
function clickFunc(event) {
    event.preventDefault();
    message.innerHTML = "Thank you, " + name.value + "!";
    name.value = "";
}
