let h1 = document.getElementById("heading")
let btn = document.getElementById("click")
btn.addEventListener("click" , clickFunc)
function clickFunc (){
    h1.style.color = "purple"
    h1.style.backgroundColor = "yellow"
    h1.style.fontSize = "28px"
}