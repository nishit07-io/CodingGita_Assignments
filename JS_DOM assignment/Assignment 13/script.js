let box = document.getElementById("box")
let btn = document.getElementById("fill")
btn.addEventListener("click" , fiilFunc)
function fiilFunc(){
    box.innerHTML = "Content updated successfully"
}