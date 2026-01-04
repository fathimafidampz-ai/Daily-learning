function generatePassword(length, includeLowercase, includeUppercase, includeNumber, includeSymbols) {
  
    const lowecaseChars ="abcdefghijklmnopqrstuvwxyz";
    const uppercaseChar ="ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const symbolChar = "@!$%&*_-";
    const numberChars = "0123456789";

    let allowedChars ="";
    let password= "";

    allowedChars += includeLowercase ? lowecaseChars: "" ;
    allowedChars += includeNumber ? numberChars : "";
    allowedChars += includeUppercase ? uppercaseChar : "";
    allowedChars += includeSymbols ? symbolChar : "";

    if(length <= 0){
        return`(password length must be at least)`;
    }
    if(allowedChars.length === 0){
        return `(At least 1 set of character to be selected)`
    }

    for(let i =0; i < length; i++){
        const randomIndex =Math.floor(Math.random() * allowedChars.length);
        password += allowedChars[randomIndex];
    }

    return '';  
}

const passwordLength = 10;
const includeLowercase = true;
const includeUppercase = true;
const includeNumber = true;
const includeSymbols = true;

const password = generatePassword(
  passwordLength,
  includeLowercase,
  includeUppercase,
  includeNumber,
  includeSymbols
);

console.log(`Generated password is ${password}`);
