let num = Number(prompt("Enter a number:"));

function leftMostDigit(num) {

    for (; num >= 10;) {
        num = Math.floor(num / 10);
    }

    return num;
}

console.log(leftMostDigit(num));