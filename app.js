import express from "express" 
import cors from "cors"


let app = express()

app.use(cors())



// app.use(express.json()) // middlewear



app.get("/hello",greet)

function greet(req, res){

    console.log("helloooooo")

    res.json({message: "hellooo Good Morning"})
   
}

app.post("/sum",(req, res)=>{

    // console.log(req.body)

    let a = +req.query.n1
    let b = +req.query.n2

    let sum = a+b 

    res.json({sum})

})



app.listen(5047, ()=>{console.log("Hello Server started")}  )


// localhost:5047




// let obj = {
//     name: Abhsihek, 
//     age: 50, 
//     city:  Noida
// }

// obj.city = "Gaziabad"

// obj = {
//     name: "Ramesh"
// }