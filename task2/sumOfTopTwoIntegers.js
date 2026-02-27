function sumOfTopTwoIntegers(arr) {
    if (Array.isArray(arr) && arr.length >= 2) {
        let max1 = -Infinity
        let max2 = -Infinity

        for (const num of arr) {
            if (num > max1) {
                max2 = max1
                max1 = num
            } else if (num > max2) {
                max2 = num
            }
        }
        return max1 + max2
    }
    return "An array with at least two integers."
}
console.log(sumOfTopTwoIntegers([1, 4, 2, 3, 5]));
console.log(sumOfTopTwoIntegers([1, 5, 2, 3, 5]));
console.log(sumOfTopTwoIntegers([-1, -2, -3]))
console.log(sumOfTopTwoIntegers([1]))

