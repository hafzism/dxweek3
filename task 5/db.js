const { MongoClient } = require("mongodb");
const uri = "mongodb://127.0.0.1:27017";

const client = new MongoClient(uri);

let db;
async function connectDB() {
  if (!db) {
    await client.connect();
    console.log("connected to mongodb"); 
    db = client.db("userdata");
  }
  return db;
}

module.exports = connectDB;
