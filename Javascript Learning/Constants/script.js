// const = variables that cant be changed
// const pi =  3.14159;
// let radius;
// let circumference;

// document.getElementById('mybutton').onclick = function(){
//     radius = document.getElementById('myinput').value;
//     radius = Number(radius);
//     circumference = 2 * pi * radius;
//     document.getElementById('myh3').textContent = `${circumference}cm`;
// }



let height;
let length;
let bredth;
let total;

document.getElementById("mybutton").onclick = function(){
    length = document.getElementById("mylength").value;
    length = Number(length);
    bredth = document.getElementById("mybredth").value;
    bredth = Number(bredth);
    height = document.getElementById("myheight").value;
    height = Number(height);
    total = length * bredth * height;
    document.getElementById("myh3").textContent = `${total}`;
    
}