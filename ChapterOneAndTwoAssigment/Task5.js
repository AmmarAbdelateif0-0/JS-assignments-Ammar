// Name: Ammar Abdellateif
//  Task 5: Looping a Triangle
// Description: Print triangle

document.getElementById("Problem").innerHTML = "Task 5: Looping a Triangle";

function Execute() {
    let length = Number(prompt("Enter length of Triangle: "));
    
    for(let i = 0 ; i < length ; i++ ){
        let star ="";
        for(let j = 0 ; j <= i ; j++ ){
            star +="#"
        }
        console.log(star);

    }

}
