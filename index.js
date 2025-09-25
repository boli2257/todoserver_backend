import express, { json } from 'express'
import cors from 'cors'
import { configDB } from './configDB.js'
import mysql from 'mysql2/promise'


const app = express()
app.use(express.json())
app.use(cors())
const PORT = process.env.PORT || 8000;

let connection

try{
    connection=await mysql.createConnection(configDB)
}catch(error){
    console.log(console.error());
    
}

app.get('/todos',async(req,res)=>{
    try {
        const sql='SELECT *FROM todolist ORDER BY timestamp DESC;'
        const [rows, fields] = await connection.execute(sql)
        console.log(rows);
        console.log(fields);
        res.send(rows)
    } catch (error) {
        console.log(error);
    }
})

app.post('/todos', async (req,res)=>{
    const {task} = req.body
    if(!task) return res.json({msg:"Hiányos adat!"})
        try {
            const sql="INSERT into todolist (task) VALUES (?)"
            const values = [task]
            const [result] = await connection.execute(sql,values)
            console.log(result);
            res.status(201).json({msg:"Sikeres hozzáadas!"})
            
        } catch (error) {
            console.log(error);
        }

    })
app.delete('/todos/:id', async (req,res)=>{
const {id} = req.params
try {
    const sql ="DELETE FROM todolist WHERE id=?"
    const values = [id]
    const [rows] = await connection.execute(sql, values)
    console.log(rows.affectedRows);
    if(rows.affectedRows==0){
        return res.json({msg:"Nincs mit törölni!"})
        
    }
    res.json({msg:"Sikeres törlés!"})
} catch (error) {   
}
})
app.post('/todos/:id', async (req, res)=>{
    const {id} = req.params

    try {
        const sql = "update todolist SET completed = NOT completed WHERE id=?"
        const values = [id]
        const [rows] = await connection.execute(sql, values)
            return res.status(200).json({msg:"Sikeres frissítés!"})
    } catch (error) {
        
    }


})



app.listen(PORT,()=>console.log(`server listening on port ${PORT}`));