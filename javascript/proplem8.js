function checkWinner(game) {

    for (let i = 0; i < 3; i++) {

        if (
            game[i][0] === game[i][1] && game[i][1] === game[i][2]
        ) {
            console.log(game[i][0]);
            return;
        }
    }

    for (let i = 0; i < 3; i++) {

        if (
            game[0][i] === game[1][i] && game[1][i] === game[2][i]
        ) {
            console.log(game[0][i]);
            return;
        }
    }

    if (
        game[0][0] === game[1][1] && game[1][1] === game[2][2]
    ) {
        console.log(game[0][0]);
        return;
    }

    if (
        game[0][2] === game[1][1] && game[1][1] === game[2][0]
    ) {
        console.log(game[0][2]);
        return;
    }
}

let game = [
    ["X", "O", "X"],
    ["X", "O", "O"],
    ["X", "X", "O"]
];

checkWinner(game);