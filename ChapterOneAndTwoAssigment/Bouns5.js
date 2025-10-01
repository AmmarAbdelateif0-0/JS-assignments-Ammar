// Name: Ammar Abdellateif
// Bonus 5: Pattern – Pyramid
// Description:   Print an inverted pyramid
document.getElementById("Problem").innerHTML = "Bonus 5: Pattern – Pyramid";

function Execute() {
    let row = Number(prompt("Enter Number of Rows : "));

    for(let i = 0 ; i < row; i++){
        let line ="";
        for(let j = 0; j <= i ;j++){
            line += " ";
        }
        for (let star = 0; star <= row -i-1; star++) {
          line += "#";
        }
        console.log(line);
    }


}
