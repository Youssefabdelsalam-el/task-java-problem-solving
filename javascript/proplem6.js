function abbreviate(word) {

    if (word.length > 10) {

        let firstChar = word[0];

        let lastChar = word[word.length - 1];

        let count = word.length - 2;

        console.log(firstChar + count + lastChar);

    } else {

        console.log(word);
    }
}

abbreviate("word");

abbreviate("jiedtyfiewfegywgffwugefg");

abbreviate("hdddddddiwdgyghwhjhdiuwifjijijwfijjwji");