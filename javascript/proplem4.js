function theSlice(arr, start, end) {

    let result = [];

    for (let i = start; i < end; i++) {
        result.push(arr[i]);
    }

    return result;
}
let numbers = [10, 20, 30, 40, 50];

console.log(theSlice(numbers, 1, 4));