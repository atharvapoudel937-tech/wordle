var height = 6; 
var width = 5; 

var row = 0; 
var col = 0; 

var gameOver = false;
var word = "MESSI";

var totalCorrectLetters = 0;


window.onload = function(){
    intialize();
}


function intialize() {

    for (let r = 0; r < height; r++) {
        for (let c = 0; c < width; c++) {
            let tile = document.createElement("span");
            tile.id = r + "-" + c;
            tile.classList.add("tile");
            tile.innerText = "";
            document.getElementById("board").appendChild(tile);
        }
    }

    document.addEventListener("keyup", (e) => {
        if (gameOver) return; 

        if ("KeyA" <= e.code && e.code <= "KeyZ") {
            if (col < width) {
                let currTile = document.getElementById(row + '-' + col);
                if (currTile.innerText == "") {
                    currTile.innerText = e.code[3];
                    col += 1;
                }
            }
        }

        else if (e.code == "Backspace") {
            if (0 < col && col <= width) {
                col -=1;
            }
            let currTile = document.getElementById(row + '-' + col);
            currTile.innerText = "";
        }

        else if (e.code == "Enter") {
            update();

            if (!gameOver) {
                row += 1; 
                col = 0; 
            }

         
            if (!gameOver && row == height) {
                gameOver = true;

                document.body.style.backgroundColor = "red";
                document.getElementById("answer").innerText =
                    "The correct word was: " + word;
            }
        }
    })
}


function update() {

    let correctThisRow = 0;

    for (let c = 0; c < width; c++) {
        let currTile = document.getElementById(row + '-' + c);
        let letter = currTile.innerText;

        if (word[c] == letter) {
            currTile.classList.add("correct");
            correctThisRow += 1;
            totalCorrectLetters += 1;
        } 
        else if (word.includes(letter)) {
            currTile.classList.add("present");
        } 
        else {
            currTile.classList.add("absent");
        }
    }

    console.log("Total correct letters so far:", totalCorrectLetters);

   
    if (correctThisRow == width) {
        gameOver = true;

        document.body.style.backgroundColor = "green";
        document.getElementById("answer").innerText = "You Won! 🎉";
    }
}
