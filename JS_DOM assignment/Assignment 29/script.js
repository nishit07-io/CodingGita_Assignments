let password = document.getElementById("password")
let counter = document.getElementById("counter")
password.addEventListener("input", clickFunc)
function clickFunc() {
    let count = password.value.length;
    counter.textContent = "Length: " + count;
    if (count >= 8) {
        counter.classList.add("green");
    } else {
        counter.classList.remove("green");
    }
}