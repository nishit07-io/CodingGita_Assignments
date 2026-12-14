let h = document.getElementById("heading")
let btn = document.getElementById("btn")
btn.addEventListener("click" , changeHead)
function changeHead(){
    h.style.color = "red"
    h.style.fontSize = 35
    h.style.backgroundColor = "blue"
}