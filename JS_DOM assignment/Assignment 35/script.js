let form = document.getElementById("myForm")
let comment = document.getElementById("comment")
let commentList = document.getElementById("commentList")
form.addEventListener("submit", clickFunc)
function clickFunc(event) {
    event.preventDefault();
    let li = document.createElement("li");
    li.textContent = comment.value;
    commentList.appendChild(li);
    comment.value = "";
}
