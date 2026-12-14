let btn = document.getElementById("button")
let para = document.getElementById("para")
btn.addEventListener("click" , changeTxt)
function changeTxt(){
    para.innerHTML = `<p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Iusto, repellat?</p>`
}