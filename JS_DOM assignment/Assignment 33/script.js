let form = document.getElementById("myForm")
form.addEventListener("submit", clickFunc)
function clickFunc(event) {
    event.preventDefault();
    form.innerHTML = "Feedback received";
}