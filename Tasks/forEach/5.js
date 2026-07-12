function vowelCount(str) {
    const vowels = ["a","i","o","u","e"];

    const object = {};

    const chars = str.toLowerCase().split("");

    chars.forEach(char =>{
        if (vowels.includes(char)) {
            if (object[char] === undefined)  object[char] = 1;
            else  object[char] ++;
        }
    });

    return object;
}

console.log(vowelCount('Elie')); // {e:2,i:1}
console.log(vowelCount('Tim')); // {i:1}
console.log(vowelCount('Matt')); // {a:1})
console.log(vowelCount('hmmm')); // {}
console.log(vowelCount('I Am awesome and so are you')); // {i: 1, a: 4, e: 3, o: 3, u: 1}

