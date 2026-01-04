const subscribe = document.getElementById("subscribe");
const visa  =document.getElementById("visa");
const MasterCard = document.getElementById("MasterCard");
const paypal =document.getElementById("paypal");
const submitbtn =document.getElementById("submitbtn");
const resultTxt = document.getElementById("resultTxt");
const resultpara= document.getElementById("resultpara");
submitbtn.onclick= function (){
    if (subscribe.checked){
        resultTxt.textContent = `you are subscribed`;

    }else{
        resultTxt.textContent = `you are not subscribed`
    }

    if(visa.checked){
        resultpara.textContent= `you are paying with visa`;
    
    }else if (MasterCard.checked){
        resultpara.textContent = `you are paying with MasterCard`;

    }
    else if(paypal.checked){
        resultpara.textContent = `you are paying with PayPay`;
    }
    else{
        resultpara.textContent  = `you must select a payment type`;
    }

}