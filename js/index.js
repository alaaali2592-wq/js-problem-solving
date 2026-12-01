
//Question1
var fName = window.prompt("Enter your Name");
var age = window.prompt("Enter your Age");
console.log("Hello " + fName+"! You are " + Number(age)+" years old and you were born around "+ (2026-age));




//Question2
var egpAmount = Number(window.prompt("Enter price in egp"));
var usd = egpAmount /47.22;
var eur = egpAmount /54.35;
var gbp= egpAmount /61.95;
console.log(egpAmount + " EGP = $" +usd.toFixed(2)+" USD, €" +eur.toFixed(2) +" EUR, £" +gbp.toFixed(2)+" GBP" );
 



//Question3
var num = Number(window.prompt("Enter your number"));
if(num % 2==0){
    console.log(num + " is an even number")
}
else{
    console.log(num + " is an odd number")
}




//Question4
var hour = 8;
if(hour >= 0 && hour <=11){
    console.log("Good morning!")
} else if(hour >= 12 && hour <=17){
    console.log("Good afternoon!")
}
else if(hour >= 18 && hour <=23){
    console.log("Good evening!")
}



//Question5
var score1 = Number(window.prompt("Enter first score"));
var score2 = Number(window.prompt("Enter second score"));
var score3 = Number(window.prompt("Enter third score"));
var avg = (score1 + score2 + score3)/3;
if(avg >= 50){
    console.log("Status: passed")
}
else{
     console.log("Status: failed")
}



//Question6
var num1 = Number(window.prompt("Enter the first number"));
var num2 = Number(window.prompt("Enter the second number"));
var operator = (window.prompt("Enter the operator"));
switch (operator) {
    case "+":
        console.log(num1 + num2)
        break;
    case "-":
        console.log(num1 - num2)
        break;
    case "/":
        console.log(num1 / num2)
        break;
    case "*":
        console.log(num1 * num2)
        break;

    default:
        console.log("Invalid operator");
        break;
}



//Question7
var num = Number(window.prompt("Enter the Number"))
for(var i =1 ; i<=10 ;i++ ){
    console.log(`${num} x ${i} = ${num*i}`);   
}




//Question8
for(var i =2 ; i<=10 ;i++){
    if(i%2==0)
        console.log(`${i}`);
    else
        continue       
}




//Question9
var res= 1;
for (var i = 1; i <= 5; i++) {
    res = res * i
}
console.log(res);




//Question10
var i = 1;
while(i*i < 50){
   i++ 
}
console.log(i);




//Question11
var num1= Number(window.prompt("first number"));
var num2= Number(window.prompt("second number"));
num1 = num1 + num2;
num2 = num1 - num2;
num1 = num1 - num2;
console.log("Num1: "+ num1 +" ,Num2: "+ num2)




//Question12
var age= Number(window.prompt("enter your age"));
var ticket=(window.prompt("have ticket?"));

if(age >= 18 || ticket ==="yes"){
    console.log("Access granted: true");
}
else{
    console.log("Access granted: false")
}




//Question13
var num1 = Number(window.prompt("Enter first number"));
var num2 = Number(window.prompt("Enter second number"));
var num3 = Number(window.prompt("Enter third number"));
if (num1 > num2) {
    if (num1 > num3) {
        console.log("Largest number is: " + num1);
    }
    else {
        console.log("Largest number is: " + num3);
    }
}
else {
    if (num2 > num3) {
        console.log("Largest number is: " + num2);
    }
    else {
        console.log("Largest number is: " + num3);
    }
}




//Question14
var hours = Number(window.prompt("Enter hours worked"));
var rate = Number(window.prompt("Enter hourly rate"));
var regular;
var overtime;
var total;
if (hours > 40) {
    regular = 40 * rate;
    overtime = (hours - 40) * rate * 1.5;
}
else {
    regular = hours * rate;
    overtime = 0;
}
total = regular + overtime;
console.log("Regular: $" + regular + ", Overtime: $" + overtime + ", Total: $" + total);





//Question15
var weight = Number(window.prompt("Enter your weight in kg"));
var height = Number(window.prompt("Enter your height in meters"));
var bmi = weight / (height * height);
if (bmi < 18.5) {
    console.log("BMI: " + bmi.toFixed(2) + " - Underweight");
}
else if (bmi < 25) {
    console.log("BMI: " + bmi.toFixed(2) + " - Normal weight");
}
else if (bmi < 30) {
    console.log("BMI: " + bmi.toFixed(2) + " - Overweight");
}
else {
    console.log("BMI: " + bmi.toFixed(2) + " - Obese");
}



//Question16
var amount = Number(window.prompt("Amount"));
var tax = amount * 0.10 ;
var discount =0;
if (amount > 100) {
    discount = amount * 0.05;
}
var finalPrice = amount + tax - discount;
console.log("Subtotal: $" + amount);
console.log("Tax: $" + tax);
console.log("Discount: $" + discount);
console.log("Final: $" + finalPrice);




//Question17
var operation = Number(window.prompt("Choose operation (1:Balance, 2:Withdraw, 3:Deposit)"));
var currentBalance = 500;
var amount;
switch (operation) {
    case 1:
        console.log("Your balance is: $" + currentBalance);
        break;
    case 2:
        amount = Number(window.prompt("Enter amount to withdraw"));
        if (amount <= currentBalance) {
            currentBalance = currentBalance - amount;
            console.log("Withdrew $" + amount + ". New balance: $" + currentBalance);
        }
        else {
            console.log("Insufficient balance");
        }
        break;
    case 3:
        amount = Number(window.prompt("Enter amount to deposit"));
        currentBalance = currentBalance + amount;
        console.log("Deposited $" + amount + ". New balance: $" + currentBalance);
        break;
    default:
        console.log("Invalid operation");
}




//Question18
for (var i = 1; i <= 100; i++) {
    if (i % 3 === 0 && i % 5 === 0) {
        console.log("FizzBuzz");
    }
    else if (i % 3 === 0) {
        console.log("Fizz");
    }
    else if (i % 5 === 0) {
        console.log("Buzz");
    }
    else {
        console.log(i);
    }
}




//Question19
var rows = Number(window.prompt("Enter number of rows"));
for (var i = 1; i <= rows; i++) {
    var stars = "";
    for (var j = 1; j <= i; j++) {
        stars = stars + "*";
    }
    console.log(stars);
}




//Question20
var num = window.prompt("Enter a num");
var sum = 0;
for (var i = 0; i < num.length; i++) {
    sum = sum + Number(num[i]);
}
console.log("Sum of digits: " + sum);