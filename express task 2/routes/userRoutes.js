const express = require('express');
const router = express.Router();
const {showUsers,createUser,newUser} = require('../controllers/userController')

router.get('/list',showUsers)
router.get('/new',newUser)
router.post('/list',createUser)


module.exports = router