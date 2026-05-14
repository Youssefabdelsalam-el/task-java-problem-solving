function checkString(word) {

    let count1 = 0;
    let count2 = 0;

    let char1 = word[0];

    let char2 = "";

    for (let i = 0; i < word.length; i++) {

        if (word[i] !== char1) {
            char2 = word[i];
        }
    }

    for (let i = 0; i < word.length; i++) {

        if (word[i] === char1) {
            count1++;
        }

        else if (word[i] === char2) {
            count2++;
        }
    }

    if (count1 === 2 && count2 === 2) {
        console.log(true);
    }

    else {
        console.log(false);
    }
}

checkString("ASSA");

checkString("STTO");

checkString("FFEE");