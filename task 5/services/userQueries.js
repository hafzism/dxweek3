const connectDB = require("../db");
const {ObjectId} = require('mongodb')

async function createUser(uname, email, hash) {
  const db = await connectDB();
  const result = await db
    .collection("users")
    .insertOne({
      username: uname,
      email: email,
      password: hash,
      status: "inactive",
    });
  return result;
}

async function findUser(uname) {
  const db = await connectDB();
  const result = await db.collection("users").findOne({ username: uname });
  return result;
}
async function showUsers() {
  const db = await connectDB();
  const result = await db.collection("users").find().toArray();
  return result;
}
async function statusUpdate(id,status){
    const db = await connectDB();
    const result = db.collection('users').updateOne({_id:new ObjectId(id)},{$set:{status:status}})
    return result
}

module.exports = { createUser, findUser, showUsers,statusUpdate };
