function largestNumbers(arr) {

    let result = [];

    for (let i = 0; i < arr.length; i++) {

        let max = arr[i][0];

        for (let j = 0; j < arr[i].length; j++) {

            if (arr[i][j] > max) {
                max = arr[i][j];
            }
        }

        result.push(max);
    }

    return result;
}

let numbers = [[1, 2, 3, 4], [45, 73, 12], [13, 13, 10]];

console.log(largestNumbers(numbers));