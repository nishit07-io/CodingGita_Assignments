let box =document.getElementById("box")
let btn = document.getElementById("click")
btn.addEventListener("click" , clickFunc)
function clickFunc(){
    box.style.boxShadow = "2px 4px 10px green"
    box.style.backgroundColor = "grey"

}