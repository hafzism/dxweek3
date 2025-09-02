const express = require('express')
const app = express()

app.set("view engine","ejs")
app.use(express.json());
app.use(express.urlencoded({ extended: true }));


app.use((req,res,next)=>{
    console.log(req.url)
    next()
})

app.get("/error",(req,res,next)=>{
    const err = new Error('something went wrong')
    next(err)
})
 
app.get('/', (req, res) => {
    res.status(200).send('hoi')
})
app.get('/home', (req, res) => {
    res.status(500).json({ message: "error" })
})

const userRouter = require('./routes/users.js')

app.use('/users', userRouter)

app.use((req,res)=>{
    res.send('not exist');
    
})

app.use((err,req,res,next)=>{
    console.error(err.message);
    res.status(500).send('error happened')
})

app.listen(3000, () => console.log('serber running...')
)