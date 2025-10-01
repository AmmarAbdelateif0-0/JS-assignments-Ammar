// Name: Ammar Abdellateif
//  Task 6: FizzBuzz
// Description: print number from 1 → 100 and replace numbers  according
/*
Numbers divisible by 3 with "Fizz" .
Numbers divisible by 5 with "Buzz" .
Numbers divisible by both 3 and 5 with "FizzBuzz" .
*/

document.getElementById("Problem").innerHTML = "Task 6: FizzBuzz";

function Execute() {
  
  for (let i = 1; i <= 100; i++) {
    
    if(i % 3 ==0 && i % 5 == 0) 
        console.log("FizzBuzz");
    
    else if ( i % 3 == 0 ) 
        console.log("Fizz");
    
    else if ( i % 5 == 0 ) 
        console.log("Buzz");
    
    else 
        console.log(i);
  }
}
