function doubleValues(arr) {
    const newArr = [];
    arr.forEach(item => newArr.push(item * 2));

    return newArr;
}

console.log(doubleValues([1,2,3])); // [2,4,6]
console.log(doubleValues([5,1,2,3,10])); // [10,2,4,6,20]

