import express, { json } from "express"   
const app = express()
const port = 5000
app.use(express.json())

let students = [
    {
        id: 1,
        name: "Ali",
        age: 20,
        course: "JavaScript"
    },
    {
        id: 2,
        name: "Sara",
        age: 22,
        course: "React"
    },
    {
        id: 3,
        name: "Ahmed",
        age: 21,
        course: "Node.js"
    }
];
//Read (GET)
//Display all students from the array.
app.get('/students', (req, res) => {
  res.send(students)
})
//Return the matching student.
app.get("/students/:id" ,(req,res)=>{
let paramsId = Number(req.params.id)
let std = students.find(function (s){
   return s.id === paramsId
})
    return res.json(std)
})
//Update (PUT)
//Creating a route to update an existing student's information.
app.put("/updateStudent/:id",(req,res)=>{
    let paramsId = Number(req.params.id)
    let std = students.find(function (s){
      return s.id === paramsId    
    })
    if(std){
    std.id = req.body.id
         std.name = req.body.name
         std.age = req.body.age
         std.course = req.body.course
         res.json(std) 
       }else{
            res.send("Student not found")
         }
})
//Delete (DELETE)
//Create a route to delete a student.
app.delete("/deleteStudent/:id",(req,res)=>{
    let paramsId = Number(req.params.id)
    students = students.filter(function(s){
        return s.id !== paramsId
    })
    res.json(students)
})
// Create (POST)
// Create a route to add a new student.
app.post("/createStudent",(req,res)=>{
    students.push(req.body)
    res.json(students)
})
app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})