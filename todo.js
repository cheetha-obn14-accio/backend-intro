import express from "express" 
import cors from "cors"
import { v4 as uuidv4 } from 'uuid';

let app = express()


app.use(cors())

app.use(express.json())





let todoArray = [
    {id: 1, title: "Learn React", flag: true},
    {id: 2, title: "Learn Node", flag: true}
]

// get all todos:
app.get("/todo",(req, res)=>{

    res.json({
        todo: todoArray
    })
     
})

// add new todo: 
app.post("/new-todo",(req, res)=>{
   
    let title = req.body?.title
    
    if(!title){
      return res.json({success: false, message: "" , err: "Title Missing", data:null})
    } 

    let obj = {
        id: uuidv4(),
        title: title,
        flag: true
    }

    todoArray.push(obj)

    return res.json({success: true, message: "New Data added" , err: "", data:todoArray})

    
     
})

app.delete("/delete-todo", (req, res)=>{
    let id = req.query?.id
    if(!id){
        return res.json({success: false, message: "" , err: "Id Missing", data:null})
    }

    let isExists = todoArray.find((item)=> item.id == id)

    if(!isExists){
         return res.json({success: false, message: "" , err: "Dont Exists", data:null})
    }

     todoArray = todoArray.filter((item)=> item.id != id)

    // todoArray = filteredData

       return res.json({success: true, message: "Data Deleted" , err: "", data:todoArray})
})

app.patch("/edit-todo", (req,res)=>{

    let id = req.query?.id 
    let text = req.body?.text

    if(!id || !text){
         return res.json({success: false, message: "" , err: "Kuch to nahi hae", data:null})
    }

    let isExists = todoArray.find((item)=> item.id == id)

    if(!isExists){
         return res.json({success: false, message: "" , err: "Dont Exists", data:null})
    }

    for(let t of todoArray){
        if(t.id == id){
            t.title = text
            break
        }
    }

    return res.json({success: true, message: "Data Updated" , err: "", data:todoArray})

})

