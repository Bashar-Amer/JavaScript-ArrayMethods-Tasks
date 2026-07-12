function capitalizeNames(arr){
  return arr.map(word => word[0].toUpperCase() + word.slice(1).toLowerCase());
}

console.log(capitalizeNames(["john", "JACOB", "jinGleHeimer", "schmidt"]));

// ["John", "Jacob", "Jingleheimer", "Schmidt"]

