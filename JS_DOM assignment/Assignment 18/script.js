let p = document.getElementById("para")
let btn = document.getElementById("click")
btn.addEventListener("click" , clickFunc)
function clickFunc (){
    p.style.fontFamily = "Courier new"
    p.style.color = "gray"
}