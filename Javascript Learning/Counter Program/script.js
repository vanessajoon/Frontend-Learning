const decreaseBtn = document.getElementById("decrement");
const resetBtn = document.getElementById("reset");
const increseBtn = document.getElementById("increment")
const countLabel = document.getElementById("count-label");
let count = 0;


increseBtn.onclick = function(){
    count++;
    countLabel.textContent = count;
}

decreaseBtn.onclick = function(){
    count--;
    countLabel.textContent = count
}
resetBtn.onclick = function(){
    count = 0;
    countLabel.textContent = count
}