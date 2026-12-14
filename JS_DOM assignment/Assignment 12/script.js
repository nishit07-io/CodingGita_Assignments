let h = document.getElementById("heading")
let btn = document.getElementById("change")
btn.addEventListener("click" , changeFunc)
function changeFunc() {
    h.innerHTML = "New Title updated"
}