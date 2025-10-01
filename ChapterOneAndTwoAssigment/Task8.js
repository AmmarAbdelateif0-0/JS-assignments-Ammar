// Name: Ammar Abdellateif
// Task 8: Chessboard (Dynamic)
// Description:  print a grid according to the value of size

document.getElementById("Problem").innerHTML = "Task 8: Chessboard (Dynamic)";

function Execute() {
  let size = Number(prompt("Enter size of grid : "));
  for (let row = 0; row < size; row++) {
    let line = "|";
    for (let col = 0; col < size; col++) {
      // black postion should achieves this eqution (row + col) % 2 == 0
      if ((row + col) % 2 == 0) line += "#|";
      else line += " |";
    }
    console.log(line);
  }
}
