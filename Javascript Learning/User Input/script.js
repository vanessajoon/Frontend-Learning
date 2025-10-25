// How to accept user input
// 1.  Easy way = window prompt
// let username = window.prompt('Enter Username')
// console.log(username)

// 2, professional way = html textbox
let username;
document.getElementById('mysubmit').onclick = function(){
    username = document.getElementById('myText').value;
    document.getElementById('myh1').textContent = `Hello ${username}`;
}