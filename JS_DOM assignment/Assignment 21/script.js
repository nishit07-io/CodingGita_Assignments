let box = document.getElementById("box")
let btn = document.getElementById("click")
btn.addEventListener("click" , clickFunc)
let count = 0
function clickFunc(){
    if(count % 2 == 0){
        box.innerHTML = "Unlocked"
        count++
    }
    else{
        box.innerHTML = "Locked"
        count++
    }
}