let textarea = document.getElementById("message")
let counter = document.getElementById("counter")
textarea.addEventListener("input", clickFunc)
function clickFunc(){
            let remaining = 80 - textarea.value.length;
            counter.textContent = "Characters remaining: " + remaining;
            if (remaining < 15) {
                counter.classList.add("red");
            } else {
                counter.classList.remove("red");
            }
        }