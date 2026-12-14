let area = document.getElementById("write")
let box = document.getElementById("box")
area.addEventListener("keydown" , btnFunc)
function btnFunc(e){
    let a = Math.floor(Math.random()*256)
    let b = Math.floor(Math.random()*256)
    let c = Math.floor(Math.random()*256)
    if(e.key === " "){
        box.style.backgroundColor = `rgb(${a},${b},${c})`
    }
}