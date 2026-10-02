import fs from'fs/promises'
async function greet(){
    return"HELLO"

}
// greet()
// .then((res)=>{
//     console.log(res);
// })
// .catch ((error)=>{
//     console.log(error);
// })
// console.log(greet());

fs.writeFile("log.txt","User sign up")
.then((res)=>{
    console.log(res);
})
.catch ((error)=>{
    console.log(error);
})

fs.readFile("log.txt",{encoding:"utf8"})
.then((res)=>{
    console.log(res);
})
.catch ((error)=>{//error ko catch function solve krta hai
    console.log(error);
})

fs.appendFile("log.txt","hi")
.then((res)=>{
    console.log(res);
})
.catch ((error)=>{
    console.log(error);
})

// fs.rm("log.txt")
// .then((res)=>{
//     console.log(res);
// })
// .catch ((error)=>{
//     console.log(error);
// })
async function fileHandling(filename){
    const data=await fs.readFile(filename,{encoding:"utf8"})
}

