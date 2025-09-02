const express= require('express');
const userRoutes = require('./routes/userRoutes')

const app = express()
app.use(express.json())
app.set('view engine','ejs')
app.use(express.urlencoded({extended:true}))
 
app.use('/users',userRoutes)

app.listen(3000,()=>{
    console.log('listening to 3000..........');
    
})
