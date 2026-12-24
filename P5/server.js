const express = require('express');
const app=express();
app.use(express.json())
let students=[
    {id:1,name:"amit",course:"cse"},
    {id:2,name:"rahul",course:"aiml"},
    {id:3,name:"priya",course:"it"},
];
app.get('/students',(req,res)=>{
    res.json(students);
});

app.listen(3000,()=>{
    console.log("server running on port 3000");
});
// 2. POST - Add a new student
app.post('/students', (req, res) => {

    const newStudent = {
        id: students.length + 1,
        name: req.body.name,
        course: req.body.course
    };

    students.push(newStudent);

    res.status(201).json({
        message: "Student added successfully",
        student: newStudent
    });
});