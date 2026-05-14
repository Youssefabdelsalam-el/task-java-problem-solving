function checkSum(arr, target) {

    for (let i = 0; i < arr.length; i++) {

        let sum = 0;

        for (let j = i; j < arr.length; j++) {

            sum += arr[j];

            if (sum === target) {
                console.log(true);
                return;
            }
        }
    }

    console.log(false);
}

checkSum([1, 2, 3, 4, 5], 7);

checkSum([1, 2, 3, 4, 5], 10);