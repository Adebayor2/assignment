conversion = () => {
    let mails = mail.value
    let lowerText = mails.toLowerCase();
    console.log(lowerText);
    display.innerHTML = lowerText
}
submit = () => {
    let items = Number(evenNumber.value)
    if (items % 2 == 0) {
        console.log('enabled');
        result.innerHTML = "Congratulation you are qualified"
    }
    else if (items > 0) {
        console.log('disabled');
    result.innerHTML = "oops you are not qualified"
    }
       else  {
        console.log('not a number');
    result.innerHTML = "Enter a valid number"
    }
}
classify = () => {
    let system = Number(weather.value)
    if (system < 19){
        console.log('Cold temperature');
        show.innerHTML = 'Cold Temperature'
    }
else if (system >=19 && system <=28)  {
        console.log('warm temperature');
        show.innerHTML = 'Warm Temperature'
        }
     else  {
        console.log('hot temp');
        
        show.innerHTML = 'hot temperature'
    } 
}
calculates = () => {
    const  inputs = Number( weight.value / height.value**2);
    console.log(inputs);
    if (inputs <18.5) {
        view.innerHTML = 'underweight'
    }
else if (inputs >=18.5 && inputs <=24.9) {
     view.innerHTML = 'Healthy'
}
else if (inputs >=25 && inputs <=29.9) {
    view.innerHTML = "Overweight" 
}
else{
    view.innerHTML = 'Obese'
}
}
enter = () =>{
    const  userName = Name.value
    const specCharacter = /^[A-Za-z0-9_]+$/;
    if (specCharacter.test(userName)){
        shown.innerHTML =  'Valid username'
    }
    else {
           shown.innerHTML =  'not a valid username'
    }
}
dectect = () => {
const luggage = Number(weightInput.value);
if (luggage < 20){
    see.innerHTML = 'underweight'
}
else if (luggage >=20 && luggage<=30) {
    see.innerHTML = 'Allowed'
}
else {
    see.innerHTML = 'Overweight'
}
}
entry = () => {
const mail = emails.value
const values = '@oauife.edu.ng'
if (mail == values ) {
    showing.innerHTML = 'True domain name'
}
else {
  showing.innerHTML = 'False domain name'
}

}
calculate =() => {
    const scores = Number(score.value);
if (scores <= 39){
    displayy.innerHTML = 'Fail'
}
else if (scores <= 40 && scores <=49)[
     displayy.innerHTML = 'pass'
]
else if (scores >= 50 && scores <=59)[
     displayy.innerHTML = 'Good'
]
else if (scores >= 60 && scores <=69)[
     displayy.innerHTML = 'VERY GOOD'
]
 else if (scores >=70 && scores <=100) {
     displayy.innerHTML = 'EXCELLENT'
 }
 else {
    displayy.innerHTML = 'Enter a Valid Score'
 }
}
discount = () => {
const amount = Number(discounts.value);
if (amount < 5000){
    viewss.innerHTML = 'No Discount'
}
else if (amount >= 5000 && amount <= 10000){
    viewss.innerHTML = '5% Discount'
}
else if (amount >=10001 && amount <=20000){
    viewss.innerHTML = '10% Discount'
}
else {
    viewss.innerHTML = '15% Discount'
}

}
statuss = () => {
    const score = Number(jambscore.value);
       console.log(score);
    if (score >=200 && score <=219){
        enterr.innerHTML = 'You have been offered Arts'
    }
    else if (score >=220 && score <=249){
        enterr.innerHTML = 'You have been offered Sciences'
    }
        else if (score >=250 && score <=279){
        enterr.innerHTML = 'You have been offered Engineering'
    }
        else if (score >=280 && score >280){
        enterr.innerHTML = 'You have been offered Medicine'
    }
}
checkVotersStatus = () => {
    const birthYear = year.value 
    const currentYear = 2025
    age = currentYear - birthYear
    console.log(age);
    if (age >=18){
      showings.innerHTML = 'You are eligible to vote'  
    }
    else if (age <18)
      showings.innerHTML = 'You are NOT eligible to vote'  
        
    
    
}

