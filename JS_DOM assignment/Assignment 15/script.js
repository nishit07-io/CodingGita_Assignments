let p = document.getElementById("status")
let btn = document.getElementById("click")
btn.addEventListener("click" , clickFunc)
function clickFunc(){
    p.innerHTML = "Process completed"
}