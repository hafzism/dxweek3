const express = require('express')
const router = express.Router()

router.get('/',(req,res)=>{
    res.send('users list')
})   
router.get('/new',(req,res)=>{
    res.render("users/new")
})

router.post('/',(req,res)=>{
    res.send(req.body.firstName)
})

module.exports = router