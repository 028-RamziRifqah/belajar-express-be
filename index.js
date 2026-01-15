//import express

//commonjs
// const express = require("express")

//module
import express from "express";

//connect mysql
import mysql from "mysql2/promise";

const db = mysql.createPool({
    host: "localhost",
    user: "root",
    password: "",
    database: "db_belajar"
})

//inisalisasi
const port = 3001;
const app = express();
app.use(express.json());

// app.post("/users", (req, res) => {
//     const {name, email} = req.body;
//     res.status(201).json({
//         id: 2,
//         name,
//         email
//     })
// })

// app.get("/", (req,res) => {
//     res.send("Pohon sawit 1kg")
// })

// app.get("/users", (req,res) => {
//     res.json({
//         id: 1,
//         name: "bahlil",
//         email: "bahlil@gmail.com" 
//     })
// })

//get
app.get("/users", async (req,res) => {
    try {
        const sql = "SELECT * FROM users"
    
        const [rows] = await db.query(sql);
        res.status(200).json(rows);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

//get by id
app.get("/users/:id", async(req,res) =>{
    try {
        const { id } = req.params
        const sql = "SELECT * FROM users WHERE id = ?";
        const [rows] = await db.query(sql, [id]);
        
        if (rows.length === 0)
            res.status(400).json({ msg: "User tidak ditemukan" })

        res.status(200).json({ msg: `Data id ${id} : ${rows[0].name}`, data: rows[0] })
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
})

//post
app.post("/users", async(req, res) => {
    try {
        const { name } = req.body;
        const sql = "INSERT INTO users (name) VALUES (?)";
        const [result] = await db.query(sql, [name]);
            res.status(201).json({ 
                id: result.insertId,
                name: name,
            });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

//put
app.put("/users/:id", async(req, res) => {
    try {
        const { id } = req.params
        const { name } = req.body

        const sql = "UPDATE users SET name = ? WHERE id = ?";
        const [result] = await db.query(sql, [name, id])    
            res.json({ msg: `User ${id} updated`, name: name, data: result});
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

//delete
app.delete("/users/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const sql = "DELETE FROM users WHERE id = ?"

        const [result] = await db.query(sql, [id])
            res.json({ msg: `User id : ${id} deleted`, data: result });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

//running server be
app.listen(port, () => {
    console.log(`Server running on : http://localhost:${port}`)
});