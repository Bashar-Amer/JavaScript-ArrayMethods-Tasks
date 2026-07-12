function showFirstAndLast (strArr) {
    const newArr = [];
    strArr.forEach(word => newArr.push(word[0]+word.at(-1)));
    return newArr;
}

console.log( showFirstAndLast(['colt','matt', 'tim', 'udemy']) ); // ["ct", "mt", "tm", "uy"]
console.log( showFirstAndLast(['hi', 'goodbye', 'smile']) ); // ['hi', 'ge', 'se']

