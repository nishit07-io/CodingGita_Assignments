let para = document.getElementById("para")
let btn = document.getElementById("btn")
btn.addEventListener("click", function() {
    if (para.style.color === "white") {
        para.style.color = "black"
        para.style.backgroundColor = "white"
    }
    else {
        para.style.color = "white"
        para.style.backgroundColor = "black"
    }
})