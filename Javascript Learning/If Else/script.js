// let age = 0;
// if (age >=18){
//     console.log('You are old enough to enter this site')
// }
// else if (age <= 0){
//     console.log('Your age must be higher than 0')
// }
// else {
//     console.log('You must be 18+ to enter this site')
// }

// let age = 25;
// let hasLicense = true;
// if (age >=16){
//     console.log('Old enough to drive')

//     if(hasLicense){
//         console.log('and have a liscense')
//     }
//     else{
//         console.log('does not have a liscense')
//     }
// }
// else{
//     console.log('Not old enough to drive')
// }

const input = document.getElementById("input");
const button = document.getElementById("mybutton");
const display = document.getElementById("display");
let age;

button.onclick = function(){
    age = input.value
    age = Number(age)
    if (age > 100){
        display.textContent = `You are too old to enter this site`;
    }
    else if (age >=18){
        display.textContent = `You can use this site`;
    }

    else if (age <= 0){
        display.textContent = `Age cannot be zero or less than zero`;
    }
    else {
        display.textContent = `You must be 18+ upward to use the site`;
    }
}