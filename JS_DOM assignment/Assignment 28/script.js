let input = document.getElementById("textInput")
let counter = document.getElementById("counter")
input.addEventListener("input", clickFunc)
function clickFunc() {
    let count = input.value.length;
    counter.textContent = "Characters: " + count;
    if (count >= 25) {
        input.classList.add("orange");
    } else {
        input.classList.remove("orange");
    }
}