let arr = [1, NaN, 2, "a", "aba"];

let numbers = [];

for (let i = 0; i < arr.length; i++) {

    if (Number.isInteger(arr[i])) {
        numbers.push(arr[i]);
    }
}

console.log(numbers);