// Name: Ammar Abdellateif
// Task 10: Custom Pattern
// Description:   Ask the user to choose a shape: Triangle or Square and enter the number of rows

document.getElementById("Problem").innerHTML = " Task 10: Custom Pattern";
let Gaza = [
  "  #####     ###     #######     ###   ",
  " #     #   #   #         #     #   #  ",
  " #         #     #      #     #     # ",
  " #   ###   #######     #      ####### ",
  " #     #   #     #    #       #     # ",
  "  #####    #     #   #######  #     # ",
];
function Execute() {
  let shape = prompt("Triangle or Square : ");
  let rows = Number(prompt("Number of the rows:"));

  if (shape == "Triangle") {
    for (let i = 0; i < rows; i++) {
      let star = "";
      for (let j = 0; j <= i; j++) {
        star += "#";
      }
      console.log(star);
    }
  } 

  else if (shape == "Square") {
    for (let i = 0; i < rows; i++) {
      let star = "";
      for (let j = 0; j < rows; j++) {
        star += "#";
      }
      console.log(star);
    }
  } 

  else {
    Gaza.forEach((row) => console.log(row));
  }
}
