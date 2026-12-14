let p1 = document.getElementById("para1")
let p2 = document.getElementById("para2")
let btn = document.getElementById("change")
btn.addEventListener("click" , changeFunc)
function changeFunc(){
    p1.innerHTML = "Ten strangers arrived at a lonely island after receiving mysterious invitations from an unknown host. The grand mansion stood silent against the dark sky, and the sea surrounded the island like an unbreakable wall. During dinner, a mysterious voice accused each guest of hiding a terrible crime. Nobody knew who was behind the strange events, but one thing was certain: someone on the island knew all their secrets, and nobody could be trusted."
}