const express = require('express')
const { showUsers, createUser, findUserById, updateUser, findUserByName, deleteUser } = require('../userQueries')
const router = express.Router()

router.get('/',async (req,res)=>{
    const list = await showUsers()
    res.send(list)
})

router.get('/new',(req,res)=>{
    res.render('newuser')
})
router.post('/new',async(req,res)=>{
    const created = await createUser(req.body);
    console.log('created',req.body,'with id:',created);
    // res.send(`created data ${req.body} with object id ${created}`)
    res.send(`Created user ${JSON.stringify(req.body)} with id: ${created}`);
})

router.get('/find',(req,res)=>{
    res.render('find',{err:''})
})
router.post('/find',async(req,res)=>{
    try{
    console.log(req.body.id);
    const result = await findUserById(req.body.id)
    res.json(result)
    }
    catch(err){
        res.render('find',{err:err.message})
    }
})

router.get('/update',(req,res)=>{
    res.render('update')
})
 
router.post('/update',async(req,res)=>{
    const {id,name,age} = req.body
    const result = await updateUser(id,{'fname':name,'age':age})
    res.send(result)
})


router.route('/delete')
.get((req,res)=>{
    res.render('delete')
})
.post(async (req,res)=>{
    try{
        console.log(req.body.id);
        const result = await deleteUser(req.body.id)
        console.log(result);
        res.send(result)
    }
    catch(err){
        console.log(err.message);
        
    }
})



router.get('/:name',async(req,res)=>{
    try{
            console.log('req');
    console.log(req.params.name);
    const result = await findUserByName(req.params.name);
    res.send(result);
    console.log(result);
    }
    catch(err){
        console.log(err.message);
    }

})



module.exports = router