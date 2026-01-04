let score = 33;
let mygrade;

switch(true){
 case score >= 90:
      mygrade="A";
      break;
  case score >=80:
    mygrade="B";
    break;
  case score >=70:
    mygrade="C";
    break;  
  case score >= 60:
    mygrade="D";
    break;
  case score >=50:
    mygrade="E";
    break;
  default:
    mygrade="F";
}
console.log(mygrade);