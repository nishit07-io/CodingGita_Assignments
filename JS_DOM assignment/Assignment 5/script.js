let detail = document.getElementById("conform")
let nam = document.getElementById("name")
let con = document.getElementById("confirm")
let btn = document.getElementById("submit")
btn.addEventListener("click" , clickFunc)
function clickFunc(e){
    e.preventDefault();
    con.innerHTML="Thank you for form filling"
    nam.value=""
}