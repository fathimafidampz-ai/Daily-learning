const mybtn = document.getElementById("mybtn");
const lab1  =document.getElementById("lab1");
const lab2 =document.getElementById("lab2")
const lab3  =document.getElementById("lab3");
const min = 1;
const max= 6;
let randomNumber1;
let randomNumber2;
let randomNumber3 ;

mybtn.onclick = function(){
     randomNumber1 = Math.floor(Math.random() * max)+ min;
    randomNumber2 =  Math.floor(Math.random() * max)+min;
    randomNumber3 = Math.floor(Math.random() * max)+ min;

    lab1.textContent = randomNumber1;
    lab2.textContent=randomNumber2;
    lab3.textContent = randomNumber3;
}
