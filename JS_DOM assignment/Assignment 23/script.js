let box = document.getElementById("box")
let btn = document.getElementById("click")
btn.addEventListener("click" , clickFunc)
let count = 0
function clickFunc (){
    let a = Math.floor(Math.random()*256)
    let b = Math.floor(Math.random()*256)
    let c = Math.floor(Math.random()*256)
    if (count % 2 == 0){
        box.style.backgroundColor = `rgb(${a} , ${b} , ${c})`
        box.innerHTML = "Success"
        count++
    }
    else{
        box.style.backgroundColor = `rgb(${a} , ${b} , ${c})`
        box.innerHTML = "404 forbridden"
        count++
    }
}