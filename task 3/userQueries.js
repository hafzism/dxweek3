const {connectDB} = require('./db')
const {ObjectId} = require('mongodb') 

async function createUser(user){
    const db = await connectDB();
    const result = await db.collection("users").insertOne(user);
    return result.insertedId;
}

async function showUsers(){
    const db = await connectDB();
    return db.collection("users").find().toArray();
}

async function updateUser(id,newdata){
    const db = await connectDB();
    const result = await db.collection("users").updateOne({_id:new ObjectId(id)},{$set:newdata});
    return result.modifiedCount;
}

async function deleteUser(id){
    const db = await connectDB();
    const result = await db.collection("users").deleteOne({_id: new ObjectId(id)})
    return result
}

async function findUser(name){
    const db = await connectDB();
    const result = await db.collection('users').findOne(name)
    return result
}

async function findUserById(id){
    const db = await connectDB()
    const result = await db.collection('users').findOne({_id: new ObjectId(id)})
    return result
}

async function findUserByName(name){
    try{
    const db = await connectDB()
    const result = await db.collection('users').findOne({fname:name});
    return result
    }
    catch(err){
        console.log(err.message);
        throw err
    }
}

module.exports = {createUser,showUsers,updateUser,deleteUser,findUser,findUserById,findUserByName}