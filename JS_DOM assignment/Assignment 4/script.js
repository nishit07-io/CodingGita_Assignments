let txt = document.getElementById("text")
let count = document.getElementById("count")
txt.addEventListener("keydown" , countFunc)
let num = 0
function countFunc(){
    num ++
    count.innerHTML = `${num}`
    if (num > 40){
        txt.style.color = "red"
    }
}