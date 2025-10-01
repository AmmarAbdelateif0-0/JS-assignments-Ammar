// Name: Ammar Abdellateif
// Task 7: Chessboard (Basic)
// Description: Print an 8×8 grid like a chessboar


document.getElementById("Problem").innerHTML = "Task 7: Chessboard (Basic)";

function Execute() {
    let size = 8;
    for(let row =0; row <size ;row++){
        let line = "|"
        for (let col = 0; col < size; col++) {
            // black postion should achieves this eqution (row + col) % 2 == 0 
            if((row+col) % 2 == 0 )
                line+="#|";
            else
                line+=" |";
        }
        console.log(line);
    } 
}
