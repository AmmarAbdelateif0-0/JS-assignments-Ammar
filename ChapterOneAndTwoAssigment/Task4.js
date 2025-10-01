// Name: Ammar Abdellateif
// Task 4: Automatic Type Conversion
/* Description: Try adding a string + a number.
                Try multiplying a string × a number.
*/
document.getElementById("Problem").innerHTML = "Task 4: Automatic Type Conversion";

function Execute() {
    let string = "11";
    let number = 23;
/* 
    in first case:
        addition operation "+" if one operand is a string, the other is converted to a string.
        first : 
            casting number to string
        second :
            concate between "Ammar" and "23"
        result : Ammar23 
*/
    console.log(`Trying add a string(${string}) + a number(${number}) :`);
    console.log(`result : ${string + number}`);
/***********************************************************************/
/* 
    in second case:
        Multiplication operation "*" always arthimatic multiplication.
        first : 
            convert "Ammar" into a number, "Ammar" is not a valid number so the result : NaN
            if string is "2" for ex the the result after converting : 2 and the finally result = 26
        second :
            multiply Nan * 23 
        result : Nan 
*/

    console.log(`Trying multiply a string(${string}) * a number(${number}) :`);
    console.log(`result : ${string * number}`);
/***********************************************************************/
}


