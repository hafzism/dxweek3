const express = require('express');
const {createUser,showUsers,updateUser,deleteUser,findUser} = require("./userQueries")
const {closeDB} = require("./db")


const { ObjectId } = require('mongodb');

const app = express();
const port = 3000


app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.set('view engine','ejs');



app.get('/',(req,res)=>{
    res.send('welcome')
})

const userRouter = require('./routes/users')

app.use("/users",userRouter)


app.use((req,res)=>{
    res.status(404).send('not exist.')
})
app.listen(port,()=>{
    console.log('server running on ',port );
    
})