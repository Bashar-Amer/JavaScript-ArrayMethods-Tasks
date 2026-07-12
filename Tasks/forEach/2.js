function onlyEvenValues(arr) {
    return arr.filter(item => item % 2 ==0);;
}

console.log(onlyEvenValues([1,2,3])); // [2]
console.log(onlyEvenValues([5,1,2,3,10])); // [2,10]

