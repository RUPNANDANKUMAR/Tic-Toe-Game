let choices=document.querySelectorAll('.choice');
console.log(choices); 

let win=document.querySelector(".win");

let turn=true;

const winConditions = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];


function playGame() {
    for(let condition of winConditions) {
        let a = choices[condition[0]].innerText;
        let b = choices[condition[1]].innerText;
        let c = choices[condition[2]].innerText;

        if (a !== "" && a === b && b === c) {
            win.innerText = "You Win!";
            win.style.backgroundColor = "lightgreen";
            disableBoard();
            return;
        }
    }
}


choices.forEach(td => {
    td.addEventListener("click",() => {

        if(td.innerText != "") return;

        if(turn == true && td.innerText == "") { 
            td.innerText="X";
            td.disable="true";
            turn =  false;
        }else {
            td.innerText="O";
            td.disable="true";
            turn = true;
        }
        playGame();
    })
})


let reset=document.querySelector(".reset");

reset.addEventListener("click",() => {
    localStorage.clear();
    location.reload();
});