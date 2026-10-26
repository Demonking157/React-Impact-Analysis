const initial=[{id:1,name:'Asha Rao',email:'asha@example.com',role:'Admin'},{id:2,name:'Rohan Mehta',email:'rohan@example.com',role:'Analyst'}];
export async function getUsers(){return structuredClone(initial)}
export async function createUser(user){return {...user,id:Date.now()}}
export async function deleteUser(id){return {id,deleted:true}}
