function extractKey(arr, key){
    return arr.map(obj => obj[key]);
}

console.log(
    extractKey([{name: 'Elie'}, {name: 'Tim'}, {name: 'Matt'}, {name: 'Colt'}], 'name')
);

// ['Elie', 'Tim', 'Matt', 'Colt']

