function firstLastIndex(arr, char) {

    let first = -1;
    let last = -1;

    for (let i = 0; i < arr.length; i++) {

        if (arr[i] === char) {

            if (first === -1) {
                first = i;
            }

            last = i;
        }
    }

    console.log([first, last]);
}

firstLastIndex(['h', 'e', 'l', 'l', 'o'], 'l');