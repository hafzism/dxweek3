const {listUsers,addUser} = require('../services/userServices')

exports.createUser = (req,res) =>{
    const name = req.body.name;
    console.log(req.body.name);
    const newuser = addUser(name);
    const users = listUsers()
    res.json(users)
}
exports.newUser = (req,res) =>{
    res.render('users/new.ejs')
}

exports.showUsers = (req,res)=> {
    const users = listUsers()
    res.json(users)
} 