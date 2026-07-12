function extractFullName(objsArr){
    return objsArr.map(obj => `${obj.first} ${obj.last}`);
}

console.log(
    extractFullName([{first: 'Elie', last:"Schoppik"}, {first: 'Tim', last:"Garcia"}, {first: 'Matt', last:"Lane"}, {first: 'Colt', last:"Steele"}]) 
);

// ['Elie Schoppik', 'Tim Garcia', 'Matt Lane', 'Colt Steele']

