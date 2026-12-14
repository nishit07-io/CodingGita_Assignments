let search = document.getElementById("search")
let counter = document.getElementById("counter")
search.addEventListener("input", clickFunc)
function clickFunc() {
    let count = search.value.length;
    counter.textContent = "Characters: " + count;
    if (count > 40) {
        counter.classList.add("red");
    } else {
        counter.classList.remove("red");
    }
}