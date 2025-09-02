// import fucy from "./add.mjs";

// console.log(fucy.add(2,4));
// console.log(fucy.sub(2,4));
 


const http = require('http')
const port = 3000
const server = http.createServer((req,res) => {
    res.writeHead(200,{"content-type":"text/plain"})
    res.write('hi this is my server')
    res.end()
})

server.listen(port,(err) =>{
    if(err) {console.log('errror',err);}
    console.log('server running on',port)
    
})


// const crypto = require('node:crypto')
// process.env.UV_THREADPOOL_SIZE = 7
// const MAX_CALL = 7
// const start = Date.now();
// for(let i =0;i<MAX_CALL;i++){
//     crypto.pbkdf2("password","salt",100000,512,"sha512",() => {
//         console.log(`hash:${i+1}`,Date.now()-start);
//     })
// }