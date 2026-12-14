let para  = document.getElementById("para")
let btn = document.getElementById("submit")
btn.addEventListener("click" , clickFunc)
function clickFunc (){
    para.innerHTML = "Button was clicked!"
}