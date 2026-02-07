let lowerScreen =document.getElementById('lowScreen')
let upperScreen=document.getElementById('upScreen')
let clearLowScreen=false;
let msg;
let firstValue;



function numb(nub){

    lowerScreen.value+=nub;

if(clearLowScreen){
    lowerScreen.value=nub;
    clearLowScreen=false;
}

}

function operator(oper){
    msg=oper;
   
    firstValue=lowerScreen.value;

    upperScreen.value+=firstValue+msg;
    clearLowScreen=true;
  

}



function equalTo(){
if(msg=='+'){

    upperScreen.value=firstValue + msg + lowerScreen.value + "=";
    lowerScreen.value=Number(firstValue)+Number(lowerScreen.value);
} 
else if(msg=='-'){
    upperScreen.value=firstValue + msg + lowerScreen.value + "=";
    lowerScreen.value=Number(firstValue)-Number(lowerScreen.value);
}
else if(msg=='x'){
    upperScreen.value=firstValue + msg + lowerScreen.value + "=";
    lowerScreen.value=Number(firstValue)*Number(lowerScreen.value);
}

else if(msg=='/'){
    upperScreen.value=firstValue + msg + lowerScreen.value + "=";
    lowerScreen.value=Number(firstValue)/Number(lowerScreen.value);
}
else if(msg=='^ -1'){
    upperScreen.value=firstValue + msg + "=";
    lowerScreen.value=Number(firstValue)**-1;
}
else if(msg=='^ 2'){
    upperScreen.value=firstValue + msg + "=";
    lowerScreen.value=Number(firstValue)**2;
}

else if(msg=='SqX'){
    upperScreen.value=firstValue + msg + "=";
    lowerScreen.value= Math.sqrt(firstValue);
}

else if(msg=='%'){
    upperScreen.value=firstValue + msg + "=";
    lowerScreen.value=Number(firstValue)*0.01;
}

}

function decimal(deci){
    lowerScreen.value = lowerScreen.value+deci;
}

function clearLsBtn(){
lowerScreen.value = "";

}

function clearAllScreenBtn(){
upperScreen.value="";
lowerScreen.value = "";

}

function backSpace(){
let value=lowerScreen.value;

lowerScreen.value = value.slice(0, -1);


}


document.getElementById("year").textContent = new Date().getFullYear();

