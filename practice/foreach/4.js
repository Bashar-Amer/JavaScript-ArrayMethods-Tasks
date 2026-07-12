const students = [
{name:"Ali",age:18},

{name:"Sara",age:25},

{name:"Ahmad",age:19},

{name:"Lina",age:30}
];

students.forEach((student)=>{
    if (student.age > 20)
        console.log(student.age);
});

