let box = document.getElementById("box")
let btn = document.getElementById("click")
let count = 0
btn.addEventListener("click" , clickFunc)
function clickFunc(){
    let a = Math.floor(Math.random()*256)
    let b = Math.floor(Math.random()*256)
    let c = Math.floor(Math.random()*256)
    box.style.backgroundColor = `rgb(${a} , ${b} , ${c})`
    console.log(a , b , c)
    if(count % 2 == 0){
        box.innerHTML = "Show"
        count++
    }
    else{
        box.innerHTML = "Hide"
        count++
    }
}