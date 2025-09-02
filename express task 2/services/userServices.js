let users = [{id:1,name:'hafeez'}];

exports.listUsers=()=> users;

exports.addUser=(user)=>{
    const newUser = {id:users.length+1,name:user}
    users.push(newUser)
    return newUser;
}