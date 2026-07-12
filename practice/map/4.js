const students=[

{name:"Ali",age:20},

{name:"Sara",age:22},

{name:"Ahmad",age:19}

];

const newStudentsArr = students.map(student => {
    student.passed = true;
    return student;
});

console.log(newStudentsArr);

