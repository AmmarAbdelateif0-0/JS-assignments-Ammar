// Name: Ammar Abdellateif
// Bonus 3: Palindrome Checker
// Description:  Print true if the word is a palindrome
document.getElementById("Problem").innerHTML = "Bonus 3: Palindrome Checker";

function Execute() {

  let word =prompt("Enter Word : ");

  let l =0 , r = word.length-1;
  let result = false;
  while(r > l){
    if(word[r] == word[l]){
      l++;
      r--;
    }
    else{
      result = false;
      break;
    }
    result = true;
  }

  console.log(`Is ${word} Palindrome ? ${result}`);
}
