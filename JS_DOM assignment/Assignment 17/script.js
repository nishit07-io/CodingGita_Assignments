let box = document.getElementById("box")
let btn = document.getElementById("click")
btn.addEventListener("click" , clickFunc)
function clickFunc (){
    box.style.border = "3px solid green"
    box.style.padding="20px"
}