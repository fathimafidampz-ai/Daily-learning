const ageInput=document.getElementById("ageInput");
const submit = document.getElementById("submit");
const result = document.getElementById("result");
 let age;


submit.onclick= function(){
  age= ageInput.value;
  age= Number(age);

  if (age >= 100){
    result.textContent = `you are too old to enter this site`;
    
  }
  else if(age >= 18) {
    result.textContent= `you are old enough to enter this site`;

  }
  else if (age == 0){
    result.textContent = `your age can't be below 0`;

  }
  else if(age < 0){
    result.textContent=`you were just born, can't enter this site`;

  }
  else{
    result.textContent = `you should be 18+ to enter this site`
;  }
}
