function addKeyAndValue(arr, key, value) {
    const newArr = [];

    arr.forEach(obj =>{ 
        obj[key] = value;
        newArr.push(obj)
    });
    return newArr;
}

console.log( 
    addKeyAndValue([{name: 'Elie'}, {name: 'Tim'}, {name: 'Matt'}, {name: 'Colt'}], 'title', 'instructor')  
); 

// [{name: 'Elie', title:'instructor'}, {name: 'Tim', title:'instructor'}, {name: 'Matt', title:'instructor'}, {name: 'Colt', title:'instructor'}]

