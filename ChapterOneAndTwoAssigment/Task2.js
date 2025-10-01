// Name: Ammar Abdellateif
//  Task 2: Number Operations
// Description: do (+,-,*,/) operations

document.getElementById("Problem").innerHTML =  "Task 2: Number Operations";

function Execute() {
    let number1 = Number(prompt("Enter First  Number : "));
    let number2 = Number(prompt("Enter Second Number : "));

    console.log(`Addition Operation       : ${number1} + ${number2} = ${number1 + number2}`);

    console.log(`Subtraction Operation    : ${number1} - ${number2} = ${number1 - number2}`);

    console.log(`Multiplication Operation : ${number1} * ${number2} = ${number1 * number2}`);

    console.log(`Division Operation       : ${number1} / ${number2} = ${number1 / number2}`);


}
