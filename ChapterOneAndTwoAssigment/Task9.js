// Name: Ammar Abdellateif
// Task 9: Conditional Execution
// Description:  Ask the user to enter their age then check if he is a Child ,Teenager ,or Adult

document.getElementById("Problem").innerHTML = "Task 9: Conditional Execution";

function Execute() {
    let age = Number(prompt("Enter Your age : "));
    
    if(age < 13) 
        console.log("you are a Child");
    else if (13 <= age && age <= 19) 
        console.log("you are a Teenager");
    else if (age > 20) 
        console.log("you are an Adult");
}
