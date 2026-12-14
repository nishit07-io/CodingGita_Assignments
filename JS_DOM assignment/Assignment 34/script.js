let form = document.getElementById("myForm")
let age = document.getElementById("age")
let result = document.getElementById("result")
form.addEventListener("submit", clickFunc)
function clickFunc(event) {
    event.preventDefault();
    if (Number(age.value) >= 18) {
        result.innerHTML = "Eligible";
    } else {
        result.innerHTML = "Not eligible";
    }
}
