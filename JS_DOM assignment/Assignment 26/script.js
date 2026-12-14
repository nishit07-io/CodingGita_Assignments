let input = document.getElementById("textInput")
let count = document.getElementById("count")
input.addEventListener("input", function() {
    let length = input.value.length
    count.textContent = length
    if (length > 35) {
        count.style.color = "red"
    }
    else {
        count.style.color = "black"
    }
})