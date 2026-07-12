function valTimesIndex(arr) {
    return arr.map((item,index) => item * index);
}


console.log(valTimesIndex([1,2,3])); // [0,2,6]
console.log(valTimesIndex([1,-2,-3])); // [0,-2,-6]
