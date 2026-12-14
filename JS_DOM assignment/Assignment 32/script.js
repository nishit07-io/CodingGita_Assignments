let form = document.getElementById("myForm")
let email = document.getElementById("email")
let message = document.getElementById("message")
let result = document.getElementById("result")

form.addEventListener("submit", clickFunc)

function clickFunc(event) {
    event.preventDefault();

    result.innerHTML = "Email: " + email.value + "<br>" +
                       "Message: " + message.value;
}