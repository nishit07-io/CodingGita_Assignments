let box = document.getElementById("box")
box.addEventListener("click" , clickFunc)
let count = 0
function clickFunc(){
    if(count % 2 == 0){
        box.innerHTML = "Online"
        box.style.backgroundColor = "green"
        count++
    }
    else{
        box.innerHTML = "Offline"
        box.style.backgroundColor = "red"
        count++
    }
}